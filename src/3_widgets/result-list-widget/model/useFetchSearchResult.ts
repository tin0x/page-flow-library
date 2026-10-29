import { useSearchBookByResultQuery } from '@entities/book/api/bookApi';
import { skipToken } from '@reduxjs/toolkit/query';
import { useSearchParams } from 'react-router-dom';

const useFetchSearchResult = () => {
  const [searchParams] = useSearchParams();

  const q = searchParams.get('q') ?? null;
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '10';

  const { data, isLoading, isError, isFetching, refetch } = useSearchBookByResultQuery(
    !q ? skipToken : { q, page, limit },
  );

  return {
    totalCount: data?.totalCount ?? 0,
    books: data?.books ?? [],
    isEmpty: data?.books?.length === 0,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export default useFetchSearchResult;
