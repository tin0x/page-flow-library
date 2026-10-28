import type { PathToImageProps } from '@entities/book/types';

export const pathToImage = ({ id, type, size = 'medium' }: PathToImageProps) => {
  const currentSize = size === 'medium' ? 'M' : 'L';

  if (type === 'author') {
    return `https://covers.openlibrary.org/a/olid/${id}-${currentSize}.jpg`;
  }

  return `https://covers.openlibrary.org/b/id/${id}-${currentSize}.jpg`;
};
