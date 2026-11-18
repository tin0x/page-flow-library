import type { CurrentAuthorDTO } from '@entities/book/schemas/AuthorByBookSchema';
import type { MappedCurrentAuthor } from '@entities/book/types';
import formatDate from '@shared/lib/utils/formatDate';
import { pathToImage } from '../lib/pathToImage';

const mapAuthorByBook = (dto: CurrentAuthorDTO): MappedCurrentAuthor => ({
  id: dto?.key ? dto.key.replace('/authors/', '') : '',
  name: dto.name,
  birthDate: dto?.birth_date ? formatDate(dto.birth_date) : 'unknown',
  deathDate: dto?.death_date ? formatDate(dto.death_date) : '',
  photo: dto.photos?.[0] ? pathToImage({ id: dto.photos[0], type: 'id', entity: 'author', size: 'large' }) : '',
  bio: typeof dto.bio === 'string' ? dto.bio || 'unknown' : dto.bio?.value || 'unknown',
});

export default mapAuthorByBook;
