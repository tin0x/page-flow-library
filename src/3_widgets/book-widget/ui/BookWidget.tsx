import { AboutAuthorCard, BookCard } from '@entities/book';
import AddToShelf from '@features/add-to-shelf';
import RemoveFromShelf from '@features/remove-from-shelf';
import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import BookSkeleton from '@shared/ui/skeletons/book-skeleton/BookSkeleton';
import useGetBook from '@widgets/book-widget/model/useGetBook';

const BookWidget = () => {
  const { book, author, shelfBooksId, isLoading, isError, refetch } = useGetBook();
  const isBookOnShelf = shelfBooksId.includes(book?.id ?? '');
  useToggleTitle(book?.title || 'Current Book');

  if (isLoading) {
    return <BookSkeleton />;
  }

  if (isError) {
    return <QueryPlaceholder type="serverError" onClick={refetch} />;
  }

  if (!book || !author) {
    return <QueryPlaceholder type="emptyData" />;
  }

  const actionSlot = isBookOnShelf ? (
    <RemoveFromShelf bookId={book.id} />
  ) : (
    <AddToShelf
      currentBook={{
        ...book,
        authorId: author?.id,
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
