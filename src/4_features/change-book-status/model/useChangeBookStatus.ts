import { useChangeBookStatusMutation } from '@features/change-book-status/api/shelfApi';
import type { Status } from '@features/change-book-status/types';
import type { AppError } from '@shared/api/supabase/createAppError';
import useAppDispatch from '@shared/lib/hooks/redux/useAppDispatch';

import { showToast } from '@shared/slices/toast/model/toastSlice';

const useChangeBookStatus = ({ status, bookId }: { status: Status; bookId: string }) => {
  const dispatch = useAppDispatch();
  const [changeStatus, { isLoading }] = useChangeBookStatusMutation();

  const handleChangeStatus = async () => {
    try {
      await changeStatus({ status, bookId });
    } catch (err) {
      const apiError = err as AppError;
      dispatch(showToast({ type: 'error', customMessage: apiError.message }));
    }
  };

  return { handleChangeStatus, isLoading };
};

export default useChangeBookStatus;
