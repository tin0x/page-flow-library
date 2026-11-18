import type { BookShelf, BookShelfDTO } from '@entities/shelf/types';
import { allowedCategories } from '@shared/lib/constants';

const mapBookShelf = (dto: BookShelfDTO): BookShelf => {
  const book = dto.books;

  return {
    status: dto.status,
    createdAt: dto.created_at,
    book: {
      id: book.id,
      title: book.title,
      description: book.description,
      authorId: book.author_id,
      author: book.author,
      cover: book.cover,
      subject: allowedCategories.includes(book.subject) ? book.subject : 'unknown',
    },
  };
};

export default mapBookShelf;
