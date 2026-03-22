using DbModel.demoDb;
using System.Text;

namespace Mvc.Api.extensions
{
    public class ErrorMiddleware
    {
        private readonly RequestDelegate next;

        public ErrorMiddleware(RequestDelegate next)
        {
            this.next = next;
        }

        public async Task Invoke(HttpContext context, _demoContext dbContext)
        {
            context.Request.EnableBuffering();

            try
            {
                await next(context);
            }
            catch (Exception ex)
            {
                await SaveErrorAsync(context, ex, dbContext);
                await HandleExceptionAsync(context);
            }
        }

        private static async Task SaveErrorAsync(HttpContext context, Exception exception, _demoContext dbContext)
        {
            try
            {
                var requestBody = await ReadRequestBodyAsync(context);
                var error = new ApiErrorLog
                {
                    Endpoint = $"{context.Request.Method} {context.Request.Path}",
                    ErrorPoint = ExtractFailurePoint(exception),
                    ErrorMessage = exception.Message,
                    StackTrace = exception.StackTrace,
                    RequestBody = requestBody,
                    CreatedAt = DateTime.UtcNow
                };

                await dbContext.ApiErrorLogs.AddAsync(error);
                await dbContext.SaveChangesAsync();
            }
            catch
            {
                // No interrumpe la respuesta principal si fallara el registro del error.
            }
        }

        private static async Task<string?> ReadRequestBodyAsync(HttpContext context)
        {
            if (context.Request.ContentLength is null or 0)
            {
                return null;
            }

            context.Request.Body.Position = 0;

            using var reader = new StreamReader(
                context.Request.Body,
                Encoding.UTF8,
                detectEncodingFromByteOrderMarks: false,
                leaveOpen: true);

            var body = await reader.ReadToEndAsync();
            context.Request.Body.Position = 0;

            return string.IsNullOrWhiteSpace(body) ? null : body;
        }

        private static string ExtractFailurePoint(Exception exception)
        {
            var firstStackLine = exception.StackTrace?
                .Split(Environment.NewLine, StringSplitOptions.RemoveEmptyEntries)
                .FirstOrDefault();

            return firstStackLine ?? exception.Source ?? "No identificado";
        }

        private static Task HandleExceptionAsync(HttpContext context)
        {
            context.Response.ContentType = "application/json";
            context.Response.StatusCode = StatusCodes.Status500InternalServerError;

            return context.Response.WriteAsJsonAsync(new
            {
                message = "Ocurrio un error en el servidor. Revise la tabla api_error_log para el detalle."
            });
        }
    }
}
