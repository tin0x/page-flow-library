import { useDeleteAccountMutation } from '@features/delete-account/api/userApi';
import type { AppError } from '@shared/api/supabase/createAppError';

const useDeleteAccount = () => {
  const [deleteAccount, { isLoading }] = useDeleteAccountMutation();

  const onDeleteAccount = async () => {
    try {
      await deleteAccount().unwrap();
    } catch (err) {
      const errorApi = err as AppError;
      console.log(errorApi.message);
    }
  };

  return { onDeleteAccount, isLoading };
};

export default useDeleteAccount;
