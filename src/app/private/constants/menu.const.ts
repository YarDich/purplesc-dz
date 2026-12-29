export interface IMenu {
  title: string | null;
  iconUrl: string;
  link: string;
}

export const PRIVATE_MENU: IMenu[] = [
  {
    title: 'Главная',
    iconUrl: './assets/icons/icon-home.svg',
    link: '/private/home',
  },
  {
    title: 'Избранное',
    iconUrl: './assets/icons/icon-favorite.svg',
    link: '/private/favorites',
  },
];