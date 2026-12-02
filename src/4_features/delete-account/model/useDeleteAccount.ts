import { useDeleteAccountMutation } from '@features/delete-account/api/userApi';
import type { AppError } from '@shared/api/supabase/createAppError';
import useAppDispatch from '@shared/lib/hooks/redux/useAppDispatch';
import { showToast } from '@shared/slices/toast/model/toastSlice';

const useDeleteAccount = () => {
  const dispatch = useAppDispatch();
  const [deleteAccount, { isLoading }] = useDeleteAccountMutation();

  const onDeleteAccount = async () => {
    try {
      await deleteAccount().unwrap();
    } catch (err) {
      const apiError = err as AppError;
      dispatch(showToast({ type: 'error', customMessage: apiError.message }));
    }
  };

  return { onDeleteAccount, isLoading };
};

export default useDeleteAccount;
