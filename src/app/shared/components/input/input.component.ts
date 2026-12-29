import { Component, inject, input, model, output, signal } from '@angular/core';

export type InputType = 'text' | 'email' | 'password' | 'number';

@Component({
  selector: 'app-input',
  styleUrl: './input.component.scss',
  templateUrl: './input.component.html',
})
export class InputComponent {
  readonly placeholder = input<string>('');
  readonly label = input<string>('');
  readonly type = input<InputType>('text');
  readonly disabled = input<boolean>(false);
  readonly iconSrc = input<string>('');

  readonly value = model<string>('');

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
  }
}