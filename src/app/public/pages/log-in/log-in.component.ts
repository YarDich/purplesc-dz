import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { InputComponent } from '../../../shared/components/input/input.component';
import { PasswordInputComponent } from '../../../shared/components/password-input/password-input.component';

@Component({
  selector: 'app-log-in',
  styleUrl: './log-in.component.scss',
  templateUrl: './log-in.component.html',
  imports: [InputComponent, PasswordInputComponent, ButtonComponent],
})
export class LogInComponent {
  login = signal('');
  password = signal('');

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
  ) {}

  onSubmit(event: Event) {
    event.preventDefault();

    if (this.login() && this.password()) {
      this.authService.login(this.login(), this.password());
      this.router.navigate(['/private/home']);
    }
  }
}