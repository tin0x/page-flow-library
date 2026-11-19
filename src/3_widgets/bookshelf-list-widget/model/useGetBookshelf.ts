import { useGetBookShelfQuery } from '@entities/shelf/api/shelfApi';
import type { Status } from '@entities/shelf/types';
import { skipToken } from '@reduxjs/toolkit/query';
import { useParams } from 'react-router-dom';

const useGetBookshelf = () => {
  const { tab = 'all' } = useParams<{ tab?: Status }>();
  const { data, isLoading, isFetching, isError, refetch } = useGetBookShelfQuery(tab ? { status: tab } : skipToken);

  return {
    bookShelf: data ?? [],
    isEmpty: data?.length === 0,
    isLoading: isLoading || isFetching,
    isError,
    refetch,
  };
};

export default useGetBookshelf;
