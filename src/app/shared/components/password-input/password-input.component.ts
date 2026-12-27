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

  readonly value = model<string>();

  readonly isVisible = { value: false };

  toggleVisibility() {
    this.isVisible.value = !this.isVisible.value;
  }

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
    this.input.emit(target.value);
  }
}