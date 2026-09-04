import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('filmly');
}
