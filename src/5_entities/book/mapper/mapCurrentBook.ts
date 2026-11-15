import type { CurrentBookDTO } from '@entities/book/schemas/CurrentBookSchema';
import type { MappedCurrentBook } from '@entities/book/types';
import { allowedCategories } from '@shared/lib/constants';
import { pathToImage } from './../lib/pathToImage';

const mapCurrentBook = (dto: CurrentBookDTO): MappedCurrentBook => ({
  id: dto.key,
  title: dto.title,
  description:
    typeof dto?.description === 'string' ? dto?.description || 'unknown' : dto?.description?.value || 'unknown',
  cover: dto.covers?.[0] ? pathToImage({ id: dto.covers[0], type: 'id', entity: 'book', size: 'large' }) : '',
  subject: dto?.subjects?.find((genre) => allowedCategories?.includes(genre)) ?? 'unknown',
});

export default mapCurrentBook;
