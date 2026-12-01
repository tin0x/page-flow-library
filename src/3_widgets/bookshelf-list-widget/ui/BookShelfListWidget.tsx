import { ShelfItem } from '@entities/shelf';
import type { Status } from '@entities/shelf/types';
import ChangeBookStatus from '@features/change-book-status';
import RemoveFromShelf from '@features/remove-from-shelf';
import useMinimumLoading from '@shared/lib/utils/useMinimumLoading';
import Modal from '@shared/ui/modal/Modal';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import BookShelfListSkeleton from '@shared/ui/skeletons/bookshelf-list-skeleton/BookShelfListSkeleton';
import { statusButton } from '@widgets/bookshelf-list-widget/model/constants';
import useGetBookshelf from '@widgets/bookshelf-list-widget/model/useGetBookshelf';
import { useCallback, useState } from 'react';

const BookShelfListWidget = () => {
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const { bookShelf, isLoading, isEmpty, isError, refetch } = useGetBookshelf();
  const showLoading = useMinimumLoading(isLoading, 500);

  const onRemoveSuccess = () => setSelectedBookId(null);
  const currentBookTitle = bookShelf.find((book) => book.book.id === selectedBookId)?.book?.title;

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
    <>
      <ul className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-5">
        {bookShelf.map((item) => (
          <li key={item.book.id}>
            <ShelfItem
              book={item.book}
              shelfInfo={{ status: item.status, whenAdded: item.createdAt }}
              renderStatusAction={renderStatusAction}
              actionSlots={
                <RemoveFromShelf
                  onBeforeRemove={() => setSelectedBookId(item.book.id)}
                  bookId={item.book.id}
                  style="icon"
                />
              }
            />
          </li>
        ))}
      </ul>
      {selectedBookId && (
        <Modal
          className="w-1/3"
          customMessage={`Are you sure you want to remove the book from the shelf titled "${currentBookTitle}"`}
          onCancel={() => setSelectedBookId(null)}
          actionSlot={<RemoveFromShelf onRemoveSuccess={onRemoveSuccess} bookId={selectedBookId} style="button" />}
        />
      )}
    </>
  );
};

export default BookShelfListWidget;
