import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { IMenu } from '../../constants/menu.const';

@Component({
  selector: 'app-menu',
  styleUrl: './menu.component.scss',
  templateUrl: './menu.component.html',
  imports: [RouterLink, RouterLinkActive],
})
export class MenuComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly items = input.required<IMenu[]>();

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/public/log-in']);
  }
}
