import ShelfItem from '@entities/shelf/ui/ShelfItem';
import ChangeBookStatus from '@features/change-book-status/ui/ChangeBookStatus';
import { statusButton } from '@widgets/bookshelf-list-widget/model/constants';
import useGetBookshelf from '@widgets/bookshelf-list-widget/model/useGetBookshelf';
import { useCallback } from 'react';

const BookShelfListWidget = () => {
  const { bookShelf } = useGetBookshelf();

  const renderStatusAction = useCallback(({ bookId }: { bookId: string }) => {
    return statusButton.map((button) => (
      <li key={button.status}>
        <ChangeBookStatus status={button.status} bookId={bookId}>
          {button.title}
        </ChangeBookStatus>
      </li>
    ));
  }, []);

  return (
    <ul className="grid grid-cols-3 gap-20">
      {bookShelf.map((item) => (
        <li key={item.book.id}>
          <ShelfItem
            book={item.book}
            shelfInfo={{ status: item.status, whenAdded: item.createdAt }}
            renderStatusAction={renderStatusAction}
          />
        </li>
      ))}
    </ul>
  );
};

export default BookShelfListWidget;
