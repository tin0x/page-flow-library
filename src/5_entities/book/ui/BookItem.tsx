import type { BookItemProps } from '@entities/book/types';
import cn from '@shared/lib/utils/cn';
import Image from '@shared/ui/image/Image';

const BookItem = ({ className, imageClass, cover, title, author, year, rating }: BookItemProps) => {
  return (
    <div className={cn('bg-bg-primary flex items-center gap-12.5 overflow-hidden rounded-2xl p-2 lg:p-4', className)}>
      <Image
        className={cn('h-35 w-25 shrink-0 rounded-md', imageClass)}
        type="product"
        src={cover}
        alt={`${title}-${author}-${year}`}
      />
      <div className="flex w-full min-w-0 flex-col gap-1 lg:gap-2">
        <p className="truncate text-xl">{title}</p>
        <span className="truncate text-base">{`${author}, ${year}`}</span>
        {rating && <span className="text-xl">{rating}</span>}
      </div>
    </div>
  );
};

export default BookItem;
