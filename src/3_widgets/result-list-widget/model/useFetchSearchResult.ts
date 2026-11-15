import { useSearchBookByResultQuery } from '@entities/book/api/bookApi';
import { useGetBookShelfByIdsQuery } from '@entities/shelf/api/shelfApi';
import { skipToken } from '@reduxjs/toolkit/query';
import { useSearchParams } from 'react-router-dom';

const useFetchSearchResult = () => {
  const [searchParams] = useSearchParams();

  const q = searchParams.get('q') ?? '';
  const sort = searchParams.get('sort') ?? 'popular';
  const subjects = searchParams.getAll('subject');
  const page = searchParams.get('page') ?? '1';
  const limit = '10';

  const {
    data: searchResult,
    isLoading: isLoadingSearchByResult,
    isError: isErrorSearchByResult,
    isFetching: isFetchingSearchByResult,
    isUninitialized: isUninitializedSearchByResult,
    refetch,
  } = useSearchBookByResultQuery(!q ? skipToken : { q, sort, subject: subjects, page, limit });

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
    isIdle: isUninitializedSearchByResult,
    isEmpty: searchResult?.books?.length === 0,
    isLoading: isLoadingSearchByResult || isLoadingShelfBooks,
    isFetching: isFetchingSearchByResult || isFetchingShelfBooks,
    isError: isErrorSearchByResult || isErrorShelfBooks,
    refetch,
  };
};

export default useFetchSearchResult;
