import type { BookRowProps } from '@entities/book/types';
import BookItem from '@entities/book/ui/BookItem';

const BookRow = ({ cover, title, author, year, rating, category, actionSlot }: BookRowProps) => {
  return (
    <div className="grid grid-cols-[2fr_1fr_1.5fr_auto] items-center rounded-md px-5.75 py-3.25">
      <BookItem cover={cover} title={title} author={author} year={year} />
      <span>{rating}</span>
      <span>{category}</span>
      {actionSlot}
    </div>
  );
};

export default BookRow;
