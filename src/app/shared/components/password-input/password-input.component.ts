import { Component, EventEmitter, Input, Output, model } from '@angular/core';

export type InputType = 'text' | 'email' | 'password' | 'number';

@Component({
  selector: 'app-password-input',
  styleUrl: './password-input.component.scss',
  templateUrl: './password-input.component.html',
})
export class PasswordInputComponent {
  @Input() placeholder = '';
  @Input() label = '';
  @Input() disabled = false;

  @Output() input = new EventEmitter<string>();

  readonly value = model<string>('');

  readonly isVisible = { value: false };

  eyeOff = `
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M1.5 8S3.9 3.75 8 3.75C12.1 3.75 14.5 8 14.5 8C14.5 8 12.1 12.25 8 12.25C3.9 12.25 1.5 8 1.5 8Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <path
        d="M2.6 2.6L13.4 13.4"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </svg>
  `;

  eyeOpen = `
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M1.5 8S3.9 3.75 8 3.75C12.1 3.75 14.5 8 14.5 8C14.5 8 12.1 12.25 8 12.25C3.9 12.25 1.5 8 1.5 8Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <circle cx="8" cy="8" r="1.9" stroke="currentColor" stroke-width="1.5" />
    </svg>
  `;

  toggleVisibility() {
    this.isVisible.value = !this.isVisible.value;
  }

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
    this.input.emit(target.value);
  }
}