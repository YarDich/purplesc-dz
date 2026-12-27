import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from '../components/menu/menu.component';
import { PRIVATE_MENU } from '../constants/menu.const';

@Component({
  selector: 'app-private-layout',
  styleUrl: './private-layout.component.scss',
  templateUrl: './private-layout.component.html',
  imports: [MenuComponent, RouterOutlet],
})
export class PrivateLayoutComponent {
  protected readonly title = 'Filmly';
  readonly menu = PRIVATE_MENU;
}
