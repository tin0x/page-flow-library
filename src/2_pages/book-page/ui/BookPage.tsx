import BackButton from '@shared/ui/back-button/BackButton';
import BookWidget from '@widgets/book-widget/ui/BookWidget';

const BookPage = () => {
  return (
    <div className='flex flex-col gap-10'>
      <BackButton name="Back to results" />
      <BookWidget />
    </div>
  );
};

export default BookPage;
