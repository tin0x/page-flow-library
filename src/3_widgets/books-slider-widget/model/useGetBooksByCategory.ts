import type { Categories } from '@entities/book';
import { useGetBooksByCategoryQuery } from '@entities/book/api/bookApi';

const useGetBooksByCategory = (category: Categories) => {
  const limit = 20;

  const { data, isLoading, isFetching, isError, refetch } = useGetBooksByCategoryQuery({ limit, category });

  return {
    books: data || [],
    isEmpty: data?.length === 0,
    isLoading: isLoading || isFetching,
    isError,
    refetch,
  };
};

export default useGetBooksByCategory;
