import type { Status } from '@entities/shelf/types';

export const statusButton: { title: string; status: Status }[] = [
  { title: 'All', status: 'all' },
  { title: 'Reading', status: 'reading' },
  { title: 'Finished', status: 'finished' },
  { title: 'Favorites', status: 'favorites' },
];
