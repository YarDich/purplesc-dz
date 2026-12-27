export interface IMenu {
  title: string;
  link: string;
  icon?: string;
}

export const PRIVATE_MENU: IMenu[] = [
  { title: 'Главная', link: '/private/home' },
  { title: 'Избранное', link: '/private/favorites' },
];