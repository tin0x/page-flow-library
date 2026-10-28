import type { BookItemProps } from '@entities/book/types';
import cn from '@shared/lib/utils/cn';
import Image from '@shared/ui/image/Image';

const BookItem = ({ className, cover, title, author, year, rating }: BookItemProps) => {
  return (
    <div className={cn('flex items-center gap-12.5', className)}>
      <Image className="h-25 w-18.75 rounded-md" type="product" src={cover} alt={`${title}-${author}-${year}`} />
      <div className="flex flex-col gap-5">
        <p className="text-xl">{title}</p>
        <span className="text-base">{`${author}, ${year}`}</span>
        {rating && <span className="text-xl">{rating}</span>}
      </div>
    </div>
  );
};

export default BookItem;
