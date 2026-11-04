import { allowedCategories } from '@entities/book/constants';
import type { BookByResultDTO } from '@entities/book/schemas/BookByResultSchema';
import type { MappedBookByResult } from '@entities/book/types';
import { pathToImage } from './../lib/pathToImage';

const mapBookByResult = (dto: BookByResultDTO): MappedBookByResult => ({
  id: dto.key,
  title: dto.title,
  author: dto?.author_name?.[0] ?? 'unknown',
  authorKey: dto?.author_key?.[0],
  category: dto.subject?.find((genre) => allowedCategories.includes(genre)) ?? 'unknown',
  year: dto?.first_publish_year?.toString() ?? 'unknown',
  cover: dto?.cover_i ? pathToImage({ id: dto.cover_i, type: 'id', entity: 'book' }) : '',
  rating: dto.ratings_average?.toFixed(1) ?? '??',
});

export default mapBookByResult;
