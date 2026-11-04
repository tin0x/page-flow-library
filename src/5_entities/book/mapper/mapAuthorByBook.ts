import type { AuthorByBookDTO } from '@entities/book/schemas/AuthorByBookSchema';
import type { AuthorByBookMapped } from '@entities/book/types';
import { pathToImage } from './../lib/pathToImage';

const mapAuthorByBook = (dto: AuthorByBookDTO): AuthorByBookMapped => ({
  name: dto.name,
  birthDate: dto?.birth_date ?? 'unknown',
  photo: dto.photos?.[0] ? pathToImage({ id: dto.photos[0], type: 'id', entity: 'author', size: 'large' }) : '',
  bio: typeof dto.bio === 'string' ? dto.bio || 'unknown' : dto.bio?.value || 'unknown',
});

export default mapAuthorByBook;
