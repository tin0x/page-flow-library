import { useLogoutMutation } from '@features/logout/api/authApi';
import type { AppError } from '@shared/api/supabase/createAppError';

const useLogout = () => {
  const [logout, { isLoading }] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      console.log('You have signed out of your account');
    } catch (err) {
      const appError = err as AppError;
      console.log(appError.message);
    }
  };

  return { handleLogout, isLoading };
};

export default useLogout;
