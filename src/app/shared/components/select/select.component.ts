import { Component, input, model } from '@angular/core';

export interface SelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-select',
  styleUrl: './select.component.scss',
  templateUrl: './select.component.html',
})
export class SelectComponent {
  readonly options = input<SelectOption[]>([]);
  readonly placeholder = input<string>('Выберите...');
  readonly disabled = input<boolean>(false);

  readonly value = model<string>('');

  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.value.set(target.value);
  }
}
