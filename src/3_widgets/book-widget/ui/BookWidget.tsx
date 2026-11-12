import { AboutAuthorCard, BookCard } from '@entities/book';
import AddToShelf from '@features/add-to-shelf';
import RemoveFromShelf from '@features/remove-from-shelf';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import BookSkeleton from '@shared/ui/skeletons/book-skeleton/BookSkeleton';
import useGetBook from '@widgets/book-widget/model/useGetBook';
import useGetBookShelf from '@widgets/book-widget/model/useGetBookShelf';
import { useSearchParams } from 'react-router-dom';

const BookWidget = () => {
  const [searchParams] = useSearchParams();
  const { book, author, isLoading, isError, refetch } = useGetBook();
  const { bookShelf, isLoadingBookShelf } = useGetBookShelf();

  const bookId = searchParams.get('bookKey');
  const isBookOnShelf = bookShelf?.some((item) => item.book.id === bookId);

  if (isLoading) {
    return <BookSkeleton />;
  }

  if (isError) {
    return <QueryPlaceholder type="serverError" onClick={refetch} />;
  }

  if (!book || !author) {
    return <QueryPlaceholder type="emptyData" />;
  }

  const actionSlot =
    isLoadingBookShelf || !bookId ? null : isBookOnShelf ? (
      <RemoveFromShelf bookId={bookId} />
    ) : (
      <AddToShelf
        currentBook={{
          ...book,
          author: author?.name,
        }}
      />
    );

  return (
    <section className="flex flex-col gap-8">
      <BookCard title={book.title} description={book.description} cover={book.cover} actionSlot={actionSlot} />
      <AboutAuthorCard
        name={author.name}
        photo={author.photo}
        bio={author.bio}
        birthDate={author.birthDate}
        deathDate={author.deathDate}
      />
    </section>
  );
};

export default BookWidget;
