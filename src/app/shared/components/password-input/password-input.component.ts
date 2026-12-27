import { Component, EventEmitter, Input, Output, model, signal } from '@angular/core';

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

  readonly isVisible = signal(false);

  toggleVisibility() {
    this.isVisible.update((v) => !v);
  }

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
    this.input.emit(target.value);
  }
}