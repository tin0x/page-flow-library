import { useAuth } from '@entities/user';
import { useGetUserPreviewQuery } from '@entities/user/api/userApi';

const useFetchProfileInfo = () => {
  const { session, isLoading: authLoading } = useAuth();
  const { data, isLoading: userLoading } = useGetUserPreviewQuery();

  return {
    user: {
      id: session?.user?.id,
      fullName: data?.fullName,
      avatarUrl: data?.avatar,
    },
    auth: {
      email: session?.user?.email,
    },
    isProfileInfoLoading: authLoading || userLoading,
  };
};

export default useFetchProfileInfo;
