import { useGetCurrentBookQuery } from '@entities/book';
import { useGetCurrentAuthorQuery } from '@entities/book/api/bookApi';
import { skipToken } from '@reduxjs/toolkit/query';
import { useSearchParams } from 'react-router-dom';

const useGetBook = () => {
  const [searchParams] = useSearchParams();
  const bookKey = searchParams.get('bookKey');
  const authorKey = searchParams.get('authorKey');

  const {
    data: book,
    isLoading: isLoadingBook,
    isFetching: isFetchingBook,
    isError: isErrorBook,
    refetch: refetchBook,
  } = useGetCurrentBookQuery(bookKey ? { key: bookKey } : skipToken);

  const {
    data: author,
    isLoading: isLoadingAuthor,
    isFetching: isFetchingAuthor,
    isError: isErrorAuthor,
    refetch: refetchAuthor,
  } = useGetCurrentAuthorQuery(authorKey ? { key: authorKey } : skipToken);

  return {
    book,
    author,
    isLoading: isLoadingBook || isLoadingAuthor || isFetchingAuthor || isFetchingBook,
    isError: isErrorAuthor || isErrorBook,
    refetch: () => {
      refetchAuthor();
      refetchBook();
    },
  };
};

export default useGetBook;
