import { AboutAuthorCard, BookCard } from '@entities/book';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import useGetBook from '@widgets/book-widget/model/useGetBook';

const BookWidget = () => {
  const { book, author, isLoading, isError, refetch } = useGetBook();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!book || !author) {
    return <QueryPlaceholder type="emptyData" />;
  }

  if (isError) {
    return <QueryPlaceholder type="serverError" onClick={refetch} />;
  }

  return (
    <section className='flex flex-col gap-8'>
      <BookCard title={book.title} description={book.description} cover={book.cover} actionSlot={''} />
      <AboutAuthorCard name={author.name} photo={author.photo} bio={author.bio} birthDate={author.birthDate} />
    </section>
  );
};

export default BookWidget;
