import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LoginRequest } from '../../../models/auth/login-request';
import { AuthService } from '../../../services/auth/auth.service';
import { UiFeedbackService } from '../../../services/ui/ui-feedback.service';

@Component({
    selector: 'app-auth',
    imports: [ReactiveFormsModule],
    templateUrl: './auth.component.html',
    styleUrl: './auth.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthComponent {
    _authServices = inject(AuthService);
    _router = inject(Router);
    _route = inject(ActivatedRoute);
    _uiFeedbackService = inject(UiFeedbackService);

    readonly submitting = signal(false);

    readonly loginForm = new FormGroup({
        username: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
        password: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
        }),
    });

    submit(): void {
        if (this.loginForm.invalid) {
            this.loginForm.markAllAsTouched();
            return;
        }

        this.submitting.set(true);
        this._uiFeedbackService.clearError();

        const loginRequest: LoginRequest = this.loginForm.getRawValue();

        this._authServices.login(loginRequest).subscribe({
            next: (response) => {
                sessionStorage.setItem('token', response.token);
                const redirectTo = this._route.snapshot.queryParamMap.get('redirectTo') || '/mantenimiento/personas';
                void this._router.navigateByUrl(redirectTo);
            },
            error: () => {
                this._uiFeedbackService.setError('Usuario o contrasena incorrectos.');
                this.submitting.set(false);
            },
            complete: () => {
                this.submitting.set(false);
            }
        });
    }
}
