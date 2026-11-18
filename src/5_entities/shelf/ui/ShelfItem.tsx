import type { ShelfItemProps } from '@entities/shelf/types';
import cn from '@shared/lib/utils/cn';
import formatDate from '@shared/lib/utils/formatDate';
import Image from '@shared/ui/image/Image';
import SelectMenu from '@shared/ui/select-menu/SelectMenu';
import { Link } from 'react-router-dom';

const ShelfItem = ({ book, shelfInfo, renderStatusAction, actionSlots }: ShelfItemProps) => {
  const { id, title, authorId, author, cover, rating } = book;
  const { status, whenAdded } = shelfInfo;

  return (
    <div className="bg-bg-primary hover:shadow-accent flex gap-5 rounded-2xl p-4 shadow-md transition-transform hover:scale-98 hover:shadow-lg">
      <Link
        to={`/book?bookKey=${id}&authorKey=${authorId}`}
        className="flex flex-1 flex-col gap-12.5 overflow-hidden rounded-2xl"
      >
        <Image className="h-60 w-full shrink-0 rounded-md" type="product" src={cover} alt={`${title}-${author}`} />
        <div className="flex w-full min-w-0 flex-col gap-2">
          <p className="truncate text-xl">{title}</p>
          <span className="truncate text-base">{author}</span>
          {rating && <span className="text-xl">{rating}</span>}
        </div>
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-col gap-2">
          <span>Status:</span>
          <span
            className={cn('truncate rounded-2xl px-2 text-center font-bold text-white', {
              'bg-tab-all': status === 'all',
              'bg-tab-reading': status === 'reading',
              'bg-tab-finished': status === 'finished',
              'bg-tab-favorites': status === 'favorites',
            })}
          >
            {status}
          </span>
        </div>
        <p>Book added: {formatDate(whenAdded)}</p>
        <SelectMenu selectSlot={<span>Status</span>}>{renderStatusAction({ bookId: id })}</SelectMenu>
        {actionSlots && <div className="flex flex-col gap-2">{actionSlots}</div>}
      </div>
    </div>
  );
};

export default ShelfItem;
