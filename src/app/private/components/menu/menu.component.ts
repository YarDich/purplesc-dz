import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { PRIVATE_MENU } from '../../constants/menu.const';

@Component({
  selector: 'app-menu',
  styleUrl: './menu.component.scss',
  templateUrl: './menu.component.html',
  imports: [RouterLink, RouterLinkActive],
})
export class MenuComponent {
  readonly menu = PRIVATE_MENU;

  constructor(private readonly authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}