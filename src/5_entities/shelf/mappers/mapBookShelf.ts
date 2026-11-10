import type { BookShelf, BookShelfDTO } from '@entities/shelf/types';
import { allowedCategories } from '@shared/lib/constants';

const mapBookShelf = (dto: BookShelfDTO): BookShelf => {
  const book = dto.books;

  return {
    status: dto.status,
    isFavorite: dto.is_favorite,
    createdAt: dto.created_at,
    book: {
      id: book.id,
      title: book.title,
      description: book.description,
      author: book.author,
      cover: book.cover,
      subject: allowedCategories.includes(book.subject) ? book.subject : 'unknown',
    },
  };
};

export default mapBookShelf;
