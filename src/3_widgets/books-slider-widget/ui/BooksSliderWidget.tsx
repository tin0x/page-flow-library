import { BookItem } from '@entities/book';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import BookSliderSkeleton from '@shared/ui/skeletons/book-slider-skeleton/BookSliderSkeleton';
import SliderContainer from '@shared/ui/slider-container/SliderContainer';
import useGetBooksByCategory from '@widgets/books-slider-widget/model/useGetBooksByCategory';
import type { BooksSliderWidgetProps } from '@widgets/books-slider-widget/types';
import { Link } from 'react-router-dom';

const BooksSliderWidget = ({ title, category }: BooksSliderWidgetProps) => {
  const { books, isEmpty, isLoading, isError, refetch } = useGetBooksByCategory(category);

  if (isLoading) {
    return <BookSliderSkeleton numberOfElements={10} />;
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
        <li className="min-w-0 shrink-0 grow-0 basis-40 lg:basis-50" key={book.id}>
          <Link to={`book?bookKey=${book.id}&authorKey=${book.authorKey}`}>
            <BookItem
              className="hover:shadow-accent flex-col gap-5 transition-transform duration-300 hover:scale-97 hover:shadow-lg"
              imageClass="w-full h-53.75"
              cover={book.cover}
              title={book.title}
              author={book.author}
              year={book.year}
            />
          </Link>
        </li>
      ))}
    </SliderContainer>
  );
};

export default BooksSliderWidget;
