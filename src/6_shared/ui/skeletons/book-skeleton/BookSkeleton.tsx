import AboutAuthorCardSkeleton from '@shared/ui/skeletons/about-author-card-skeleton/AboutAuthorCardSkeleton';
import BookCardSkeleton from '@shared/ui/skeletons/book-card-skeleton/BookCardSkeleton';

const BookSkeleton = () => {
  return (
    <section className="flex flex-col gap-8">
      <BookCardSkeleton />
      <AboutAuthorCardSkeleton />
    </section>
  );
};

export default BookSkeleton;
