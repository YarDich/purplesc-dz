import { Component, input, model, signal } from '@angular/core';

@Component({
  selector: 'app-password-input',
  styleUrl: './password-input.component.scss',
  templateUrl: './password-input.component.html',
})
export class PasswordInputComponent {
  readonly placeholder = input<string>('');
  readonly label = input<string>('');
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');

  readonly isVisible = signal(false);

  toggleVisibility() {
    this.isVisible.update((v) => !v);
  }

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
  }
}