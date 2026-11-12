import { pathToImage } from '@entities/book/lib/pathToImage';
import type { BookByCategoryDTO } from '@entities/book/schemas/BookByCategorySchema';
import type { MappedBookByCategory } from '@entities/book/types';

const mapBookByCategory = (dto: BookByCategoryDTO): MappedBookByCategory => {
  const author = dto.author_name?.[0] ?? dto.authors?.[0]?.name ?? 'unknown';
  const rawAuthorKey = dto.author_key?.[0] ?? dto.authors?.[0]?.key;
  const authorKey = rawAuthorKey ? rawAuthorKey.replace('/authors/', '') : '';
  const coverId = dto.cover_i ?? dto.cover_id;
  const cover = typeof coverId === 'number' ? pathToImage({ id: coverId, type: 'id', entity: 'book' }) : '';

  return {
    id: dto.key,
    title: dto.title,
    author,
    authorKey,
    year: dto.first_publish_year?.toString() ?? 'unknown',
    cover,
  };
};

export default mapBookByCategory;
