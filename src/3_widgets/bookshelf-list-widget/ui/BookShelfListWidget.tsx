import type { Status } from '@entities/shelf/types';
import ShelfItem from '@entities/shelf/ui/ShelfItem';
import ChangeBookStatus from '@features/change-book-status/ui/ChangeBookStatus';
import RemoveFromShelf from '@features/remove-from-shelf';
import useMinimumLoading from '@shared/lib/utils/useMinimumLoading';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import BookShelfListSkeleton from '@shared/ui/skeletons/bookshelf-list-skeleton/BookShelfListSkeleton';
import { statusButton } from '@widgets/bookshelf-list-widget/model/constants';
import useGetBookshelf from '@widgets/bookshelf-list-widget/model/useGetBookshelf';
import { useCallback } from 'react';

const BookShelfListWidget = () => {
  const { bookShelf, isLoading, isEmpty, isError, refetch } = useGetBookshelf();
  const showLoading = useMinimumLoading(isLoading, 500);

  const renderStatusAction = useCallback(({ status, bookId }: { status: Status; bookId: string }) => {
    return statusButton
      .filter((stat) => stat.status !== status)
      .map((button) => (
        <li key={button.status}>
          <ChangeBookStatus status={button.status} bookId={bookId}>
            {button.title}
          </ChangeBookStatus>
        </li>
      ));
  }, []);

  if (showLoading) {
    return <BookShelfListSkeleton />;
  }

  if (isEmpty) {
    return <QueryPlaceholder type="emptyData" />;
  }

  if (isError) {
    return <QueryPlaceholder type="serverError" onClick={refetch} />;
  }

  return (
    <ul className="grid grid-cols-3 gap-20">
      {bookShelf.map((item) => (
        <li key={item.book.id}>
          <ShelfItem
            book={item.book}
            shelfInfo={{ status: item.status, whenAdded: item.createdAt }}
            renderStatusAction={renderStatusAction}
            actionSlots={<RemoveFromShelf bookId={item.book.id} style="icon" />}
          />
        </li>
      ))}
    </ul>
  );
};

export default BookShelfListWidget;
