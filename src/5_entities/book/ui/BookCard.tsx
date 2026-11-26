import type { BookCardProps } from '@entities/book/types';
import Image from '@shared/ui/image/Image';

const BookCard = ({ title, description, cover, actionSlot }: BookCardProps) => {
  return (
    <div className="flex gap-10">
      <Image className="h-120 w-75 rounded-xl" src={cover} type="product" alt="cover-book" />
      <div className="flex w-full flex-col gap-5">
        <h1 className="text-3xl">{title}</h1>
        <div className="text-xl italic">
          <p>{description}</p>
        </div>
        {actionSlot}
      </div>
    </div>
  );
};

export default BookCard;
