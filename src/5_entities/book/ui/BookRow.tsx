import type { BookRowProps } from '@entities/book/types';
import BookItem from '@entities/book/ui/BookItem';
import cn from '@shared/lib/utils/cn';

const BookRow = ({ cover, title, author, year, rating, category, onShelf }: BookRowProps) => {
  const status = onShelf ? 'On Shelf' : 'Available';

  return (
    <div className="hover:shadow-accent bg-bg-primary grid grid-cols-[1fr_auto] items-center rounded-md px-2 sm:px-5.75 py-3.25 text-center text-lg transition-transform duration-200 hover:scale-102 hover:shadow-lg md:grid-cols-[3fr_1fr_1fr_1fr]">
      <BookItem className="text-left text-lg" cover={cover} title={title} author={author} year={year} />
      <span className="hidden md:block">{rating}</span>
      <span className="hidden md:block">{category}</span>
      <div className='mx-auto'>
        <span
          className={cn('rounded-2xl hidden sm:block w-max px-4 py-2 font-bold text-white', {
            'bg-green-600': onShelf,
            'bg-accent': !onShelf,
          })}
        >
          {status}
        </span>
      </div>
    </div>
  );
};

export default BookRow;
