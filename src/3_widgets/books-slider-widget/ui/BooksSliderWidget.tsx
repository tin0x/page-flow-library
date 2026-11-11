import { BookItem } from '@entities/book';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import SliderContainer from '@shared/ui/slider-container/SliderContainer';
import useGetBooksByCategory from '@widgets/books-slider-widget/model/useGetBooksByCategory';
import type { BooksSliderWidgetProps } from '@widgets/books-slider-widget/types';

const BooksSliderWidget = ({ title, category }: BooksSliderWidgetProps) => {
  const { books, isEmpty, isLoading, isError, refetch } = useGetBooksByCategory(category);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isEmpty) {
    return <QueryPlaceholder type="emptyData" />;
  }

  if (isError) {
    return <QueryPlaceholder type="serverError" onClick={refetch} />;
  }

  return (
    <SliderContainer title={title}>
      {books.map((book) => (
        <li className="shrink-0 grow-0 basis-50 min-w-0" key={book.id}>
          <BookItem
            className="flex-col gap-5"
            imageClass='w-full h-[215px]'
            cover={book.cover}
            title={book.title}
            author={book.author}
            year={book.year}
            rating={book.rating}
          />
        </li>
      ))}
    </SliderContainer>
  );
};

export default BooksSliderWidget;
