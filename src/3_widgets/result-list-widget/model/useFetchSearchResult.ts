import { useSearchBookByResultQuery } from '@entities/book/api/bookApi';
import { useGetBookShelfByIdsQuery } from '@entities/shelf/api/shelfApi';
import { skipToken } from '@reduxjs/toolkit/query';
import { useSearchParams } from 'react-router-dom';

const useFetchSearchResult = () => {
  const [searchParams] = useSearchParams();

  const q = searchParams.get('q') ?? null;
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '10';

  const {
    data: searchResult,
    isLoading: isLoadingSearchByResult,
    isError: isErrorSearchByResult,
    isFetching: isFetchingSearchByResult,
    refetch,
  } = useSearchBookByResultQuery(!q ? skipToken : { q, page, limit });

  const bookIds = searchResult?.books?.map((book) => book.id) ?? [];

  const {
    data: shelfBooks,
    isLoading: isLoadingShelfBooks,
    isError: isErrorShelfBooks,
    isFetching: isFetchingShelfBooks,
  } = useGetBookShelfByIdsQuery(bookIds.length >= 1 ? { bookIds } : skipToken);

  return {
    totalCount: searchResult?.totalCount ?? 0,
    books: searchResult?.books ?? [],
    shelfBooksIds: shelfBooks?.map((item) => item.book.id) ?? [],
    isEmpty: searchResult?.books?.length === 0,
    isLoading: isLoadingSearchByResult || isLoadingShelfBooks,
    isFetching: isFetchingSearchByResult || isFetchingShelfBooks,
    isError: isErrorSearchByResult || isErrorShelfBooks,
    refetch,
  };
};

export default useFetchSearchResult;
