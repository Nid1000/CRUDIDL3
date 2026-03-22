import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { UiFeedbackService } from './services/ui/ui-feedback.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly router = inject(Router);
  readonly uiFeedbackService = inject(UiFeedbackService);
  protected readonly title = signal('crud_angular');
  readonly isAuthenticated = computed(() => !!sessionStorage.getItem('token'));

  logout(): void {
    sessionStorage.removeItem('token');
    this.uiFeedbackService.clearError();
    void this.router.navigate(['/']);
  }
}
