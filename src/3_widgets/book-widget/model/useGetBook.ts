import { useGetCurrentBookQuery } from '@entities/book';
import { useGetCurrentAuthorQuery } from '@entities/book/api/bookApi';
import { useGetBookShelfByIdsQuery } from '@entities/shelf/api/shelfApi';
import { skipToken } from '@reduxjs/toolkit/query';
import { useSearchParams } from 'react-router-dom';

const useGetBook = () => {
  const [searchParams] = useSearchParams();
  const bookKey = searchParams.get('bookKey');
  const authorKey = searchParams.get('authorKey');

  const {
    data: book,
    isLoading: isLoadingBook,
    isError: isErrorBook,
    refetch: refetchBook,
  } = useGetCurrentBookQuery(bookKey ? { key: bookKey } : skipToken);

  const {
    data: author,
    isLoading: isLoadingAuthor,
    isError: isErrorAuthor,
    refetch: refetchAuthor,
  } = useGetCurrentAuthorQuery(authorKey ? { key: authorKey } : skipToken);

  const {
    data: shelfBooks,
    isLoading: isLoadingShelfBooks,
    isError: isErrorShelfBooks,
  } = useGetBookShelfByIdsQuery(book?.id ? { bookIds: [book?.id] } : skipToken);

  return {
    book,
    author,
    shelfBooksId: shelfBooks?.map((item) => item.book.id) ?? [],
    isLoading: isLoadingBook || isLoadingAuthor || isLoadingShelfBooks,
    isError: isErrorAuthor || isErrorBook || isErrorShelfBooks,
    refetch: () => {
      refetchAuthor();
      refetchBook();
    },
  };
};

export default useGetBook;
