import type { ShelfItemProps } from '@entities/shelf/types';
import cn from '@shared/lib/utils/cn';
import formatDate from '@shared/lib/utils/formatDate';
import Image from '@shared/ui/image/Image';
import { Link } from 'react-router-dom';

const ShelfItem = ({ book, shelfInfo, actionSlots }: ShelfItemProps) => {
  const { id, title, author, cover, rating } = book;
  const { status, whenAdded } = shelfInfo;

  return (
    <Link to={`/book?bookKey=${id}&authorKey=${''}`}>
      <div className="bg-bg-primary hover:shadow-accent flex hover:shadow-lg gap-5 rounded-2xl p-4 shadow-md transition-transform hover:scale-98">
        <div className="bg-bg-primary flex flex-1 flex-col gap-12.5 overflow-hidden rounded-2xl">
          <Image className="h-60 w-full shrink-0 rounded-md" type="product" src={cover} alt={`${title}-${author}`} />
          <div className="flex w-full min-w-0 flex-col gap-2">
            <p className="truncate text-xl">{title}</p>
            <span className="truncate text-base">{author}</span>
            {rating && <span className="text-xl">{rating}</span>}
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-col gap-2">
            <span>Status:</span>
            <span
              className={cn('truncate rounded-2xl px-2 text-center font-bold text-white', {
                'bg-accent': status === 'reading',
                'bg-green-600': status === 'finished',
              })}
            >
              {status}
            </span>
          </div>
          <p>Book added: {formatDate(whenAdded)}</p>
          <div className="flex flex-col gap-2">{actionSlots}</div>
        </div>
      </div>
    </Link>
  );
};

export default ShelfItem;
