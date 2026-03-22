using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DbModel.demoDb;

[Table("api_error_log")]
public partial class ApiErrorLog
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("endpoint")]
    [StringLength(300)]
    public string Endpoint { get; set; } = string.Empty;

    [Column("error_point")]
    [StringLength(500)]
    public string ErrorPoint { get; set; } = string.Empty;

    [Column("error_message")]
    [StringLength(2000)]
    public string ErrorMessage { get; set; } = string.Empty;

    [Column("stack_trace", TypeName = "text")]
    public string? StackTrace { get; set; }

    [Column("request_body", TypeName = "longtext")]
    public string? RequestBody { get; set; }

    [Column("created_at", TypeName = "datetime")]
    public DateTime CreatedAt { get; set; }
}
