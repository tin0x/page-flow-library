import type { BookCardProps } from '@entities/book/types';
import Image from '@shared/ui/image/Image';

const BookCard = ({ title, description, cover, actionSlot }: BookCardProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-10">
      <Image className="sm:w-75 w-full h-120 rounded-xl" src={cover} type="product" alt="cover-book" />
      <div className="flex w-full flex-col gap-5">
        <h1 className="text-3xl">{title}</h1>
        <div className="text-xl italic text-justify md:text-left">
          <p className='md:line-clamp-12 line-clamp-none'>{description}</p>
        </div>
        {actionSlot}
      </div>
    </div>
  );
};

export default BookCard;
