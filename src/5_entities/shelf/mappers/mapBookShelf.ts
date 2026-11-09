import type { BookShelf, BookShelfDTO } from '@entities/shelf/types';
import { allowedCategories } from '@shared/lib/constants';

const mapBookShelf = (dto: BookShelfDTO): BookShelf => {
  const book = dto.books[0];

  return {
    status: dto.status,
    isFavorite: dto.is_favorite,
    createdAt: dto.created_at,
    book: {
      bookId: book.external_book,
      description: book.description,
      author: book.author_name,
      cover: book.cover_id,
      year: book.first_publish_year,
      editionCount: book.edition_count,
      subject: book.subjects.find((genre) => allowedCategories.includes(genre)) ?? 'unknown',
      createdAt: book.created_at,
    },
  };
};

export default mapBookShelf;
