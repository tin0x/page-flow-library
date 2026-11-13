import type { BookRowProps } from '@entities/book/types';
import BookItem from '@entities/book/ui/BookItem';

const BookRow = ({ cover, title, author, year, rating, category, status }: BookRowProps) => {
  return (
    <div className="hover:shadow-accent bg-bg-primary grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-md px-5.75 py-3.25 text-center text-lg transition-transform duration-200 hover:scale-102 hover:shadow-lg">
      <BookItem className="text-left text-lg" cover={cover} title={title} author={author} year={year} />
      <span>{rating}</span>
      <span>{category}</span>
      <div>
        <span className="rounded-2xl bg-green-600 px-4 py-2 font-bold text-white">{status}</span>
      </div>
    </div>
  );
};

export default BookRow;
