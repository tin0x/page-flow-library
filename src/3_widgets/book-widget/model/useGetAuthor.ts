import { useGetCurrentAuthorQuery } from '@entities/book/api/bookApi';
import { skipToken } from '@reduxjs/toolkit/query';
import { useSearchParams } from 'react-router-dom';

const useGetAuthor = () => {
  const [searchParams] = useSearchParams();
  const authorKey = searchParams.get('authorKey');
  const { data, isLoading, isFetching, isError, refetch } = useGetCurrentAuthorQuery(
    authorKey ? { key: authorKey } : skipToken,
  );

  return {
    author: data,
    isLoading: isLoading || isFetching,
    isError,
    refetch,
  };
};

export default useGetAuthor;
