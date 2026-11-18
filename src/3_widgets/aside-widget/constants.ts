import BookShelfIcon from '@shared/assets/icons/bookshelf-icon.svg?react';
import HouseIcon from '@shared/assets/icons/house-icon.svg?react';
import SearchIcon from '@shared/assets/icons/search-icon.svg?react';

export const navigationLinks = [
  {
    Icon: HouseIcon,
    name: 'Home',
    path: '/',
  },
  {
    Icon: SearchIcon,
    name: 'Search',
    path: '/search?page=1',
  },
  {
    Icon: BookShelfIcon,
    name: 'My Shelf',
    path: '/my-shelf/all',
  },
];

export const helpLinks = [
  {
    label: 'About',
    path: '/about',
  },
  {
    label: 'Support',
    path: '/support',
  },
  {
    label: 'Terms & Condition',
    path: '/terms-condition',
  },
];
