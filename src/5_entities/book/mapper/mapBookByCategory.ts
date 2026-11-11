import { pathToImage } from '@entities/book/lib/pathToImage';
import type { BookByCategoryDTO } from '@entities/book/schemas/BookByCategorySchema';
import type { MappedBookByCategory } from '@entities/book/types';

const mapBookByCategory = (dto: BookByCategoryDTO): MappedBookByCategory => ({
  id: dto.key,
  title: dto.title,
  author: dto?.author_name?.[0] ?? 'unknown',
  authorKey: dto?.author_key?.[0],
  year: dto?.first_publish_year?.toString() ?? 'unknown',
  cover: dto?.cover_i ? pathToImage({ id: dto.cover_i, type: 'id', entity: 'book' }) : '',
});

export default mapBookByCategory;
