import { Component, signal } from '@angular/core';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { PasswordInputComponent } from '../../shared/components/password-input/password-input.component';

@Component({
  selector: 'app-public-layout',
  styleUrl: './public-layout.component.scss',
  templateUrl: './public-layout.component.html',
  imports: [InputComponent, PasswordInputComponent, ButtonComponent],
})
export class PublicLayoutComponent {
  login = signal('');
  password = signal('');

  onSubmit(event: Event) {
    event.preventDefault();
    console.log('login:', this.login());
    console.log('password:', this.password());
  }
}