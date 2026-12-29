import { Component } from '@angular/core';

@Component({
  selector: 'app-favorites',
  styleUrl: './favorites.component.scss',
  templateUrl: './favorites.component.html',
})
export class FavoritesComponent {
  protected readonly title = 'Избранное';
}