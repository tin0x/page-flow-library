import { useGetBookShelfByIdsQuery } from '@entities/shelf/api/shelfApi';

const useGetBookShelf = () => {
  const { data, isLoading, isFetching, isError, refetch } = useGetBookShelfByIdsQuery();

  return {
    bookShelf: data ?? [],
    isEmpty: data?.length === 0,
    isLoadingBookShelf: isLoading || isFetching,
    isError,
    refetch,
  };
};

export default useGetBookShelf;
