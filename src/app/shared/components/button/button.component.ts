import { Component, EventEmitter, inject, input, output } from '@angular/core';

export type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-button',
  styleUrl: './button.component.scss',
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  readonly text = input<string>('');
  readonly type = input<ButtonType>('button');
  readonly disabled = input<boolean>(false);

  readonly clicked = output<void>();

  onClick() {
    this.clicked.emit();
  }
}