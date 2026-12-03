import BackButton from '@shared/ui/back-button/BackButton';
import BookWidget from '@widgets/book-widget';

const BookPage = () => {
  return (
    <div className="flex flex-col gap-10">
      <BackButton />
      <BookWidget />
    </div>
  );
};

export default BookPage;
