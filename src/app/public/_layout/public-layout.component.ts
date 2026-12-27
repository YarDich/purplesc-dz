import { Component } from '@angular/core';
import { InputComponent } from '../../shared/components/input/input.component';
import { PasswordInputComponent } from '../../shared/components/password-input/password-input.component';

@Component({
  selector: 'app-public-layout',
  styleUrl: './public-layout.component.scss',
  templateUrl: './public-layout.component.html',
  imports: [InputComponent, PasswordInputComponent],
})
export class PublicLayoutComponent {
  login = '';
  password = '';

  onLoginInput(value: string) {
    this.login = value;
  }

  onPasswordInput(value: string) {
    this.password = value;
  }

  onSubmit(event: Event) {
    event.preventDefault();
    console.log('login:', this.login);
    console.log('password:', this.password);
  }
}