import type { CurrentBookDTO } from '@entities/book/schemas/CurrentBookSchema';
import type { CurrentBookMapped } from '@entities/book/types';
import { pathToImage } from './../lib/pathToImage';

const mapCurrentBook = (dto: CurrentBookDTO): CurrentBookMapped => ({
  title: dto.title,
  description:
    typeof dto?.description === 'string' ? dto?.description || 'unknown' : dto?.description?.value || 'unknown',
  cover: dto.covers?.[0] ? pathToImage({ id: dto.covers[0], type: 'id', entity: 'book', size: 'large' }) : '',
  created: dto.created.value ?? 'unknown',
});

export default mapCurrentBook;
