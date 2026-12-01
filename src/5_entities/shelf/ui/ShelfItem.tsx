import type { ShelfItemProps } from '@entities/shelf/types';
import cn from '@shared/lib/utils/cn';
import formatDate from '@shared/lib/utils/formatDate';
import Image from '@shared/ui/image/Image';
import SelectMenu from '@shared/ui/select-menu/SelectMenu';
import { Link } from 'react-router-dom';

const ShelfItem = ({ book, shelfInfo, renderStatusAction, actionSlots }: ShelfItemProps) => {
  const { id, title, authorId, author, cover, rating } = book;
  const { status, whenAdded } = shelfInfo;

  const pathToBook = `/book?bookKey=${id}&authorKey=${authorId}`;

  return (
    <div className="bg-bg-primary hover:shadow-accent shadow-popover flex items-stretch justify-between gap-4 rounded-2xl p-4 transition-all hover:scale-[1.01] hover:shadow-lg">
      <Link to={pathToBook}>
        <Image
          className="h-60 w-40 shrink-0 rounded-xl object-cover shadow-sm transition-transform group-hover:scale-105"
          type="product"
          src={cover}
          alt={`${title}-${author}`}
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between min-w-0">
        <SelectMenu
          className="min-w-auto"
          buttonStyle={cn('py-2 border-2', {
            'bg-tab-all': status === 'all',
            'bg-tab-reading border-tab-reading-accent': status === 'reading',
            'bg-tab-finished border-tab-finished-accent': status === 'finished',
            'bg-tab-favorites border-tab-favorites-accent': status === 'favorites',
          })}
          selectSlot={
            <span
              className={cn(
                'inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase',
                {
                  'text-tab-favorites-accent': status === 'favorites',
                  'text-tab-finished-accent': status === 'finished',
                  'text-tab-reading-accent': status === 'reading',
                },
              )}
            >
              {status}
            </span>
          }
        >
          {renderStatusAction({ status, bookId: id })}
        </SelectMenu>
        <Link to={pathToBook}>
          <div className="flex flex-col gap-1">
            <p className="line-clamp-2 text-lg font-semibold transition-colors">{title}</p>
            <span className="truncate text-sm text-gray-500">{author}</span>
            {rating && <span className="text-sm font-medium">★ {rating}</span>}
          </div>
        </Link>
        <div className="flex items-center justify-between gap-2 border-t border-gray-400 pt-2">
          <span className="text-gray-400">Added: {formatDate(whenAdded)}</span>
          {actionSlots}
        </div>
      </div>
    </div>
  );
};

export default ShelfItem;
