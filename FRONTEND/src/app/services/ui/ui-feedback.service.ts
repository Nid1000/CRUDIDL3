import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UiFeedbackService {
  readonly errorMessage = signal<string | null>(null);

  setError(message: string): void {
    this.errorMessage.set(message);
  }

  clearError(): void {
    this.errorMessage.set(null);
  }
}
