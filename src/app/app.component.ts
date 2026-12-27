import { Component } from '@angular/core';
import { PublicLayoutComponent } from './public/_layout/public-layout.component';

@Component({
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
  imports: [PublicLayoutComponent],
})
export class App {
  protected readonly title = 'filmly';
}