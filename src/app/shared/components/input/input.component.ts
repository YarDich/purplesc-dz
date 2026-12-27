import { Component, Input, model } from '@angular/core';

export type InputType = 'text' | 'email' | 'password' | 'number';

@Component({
  selector: 'app-input',
  styleUrl: './input.component.scss',
  templateUrl: './input.component.html',
})
export class InputComponent {
  @Input() placeholder = '';
  @Input() label = '';
  @Input() type: InputType = 'text';
  @Input() disabled = false;
  @Input() iconSrc = '';

  readonly value = model<string>('');

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
  }
}