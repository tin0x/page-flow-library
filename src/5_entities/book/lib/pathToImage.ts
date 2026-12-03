import type { PathToImageProps } from '@entities/book/types';

export const pathToImage = ({ id, type, entity, size = 'medium' }: PathToImageProps) => {
  const currentSize = size === 'medium' ? 'M' : 'L';

  if (entity === 'author') {
    return `https://covers.openlibrary.org/a/${type}/${id}-${currentSize}.jpg`;
  }

  return `https://covers.openlibrary.org/b/${type}/${id}-${currentSize}.jpg`;
};


