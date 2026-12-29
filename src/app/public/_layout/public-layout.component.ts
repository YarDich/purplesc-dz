import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-public-layout',
  styleUrl: './public-layout.component.scss',
  templateUrl: './public-layout.component.html',
  imports: [RouterOutlet],
})
export class PublicLayoutComponent {
  protected readonly title = 'Filmly';
}