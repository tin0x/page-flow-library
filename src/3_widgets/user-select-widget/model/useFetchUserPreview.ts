import { useGetUserPreviewQuery } from '@entities/user/api/userApi';

const useFetchUserPreview = () => {
  const { data, isLoading, isFetching, isError, refetch } = useGetUserPreviewQuery();

  return {
    user: data,
    isLoading: isLoading || isFetching,
    isError,
    refetch,
  };
};

export default useFetchUserPreview;
