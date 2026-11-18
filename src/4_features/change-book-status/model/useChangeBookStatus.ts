import { useChangeBookStatusMutation } from '@features/change-book-status/api/shelfApi';
import type { Status } from '@features/change-book-status/types';
import type { AppError } from '@shared/api/supabase/createAppError';

const useChangeBookStatus = ({ status, bookId }: { status: Status; bookId: string }) => {
  const [changeStatus, { isLoading }] = useChangeBookStatusMutation();

  const handleChangeStatus = async () => {
    try {
      await changeStatus({ status, bookId });
    } catch (err) {
      const apiError = err as AppError;
      console.log(`${apiError.statusCode}: ${apiError.message}`);
    }
  };

  return { handleChangeStatus, isLoading };
};

export default useChangeBookStatus;
