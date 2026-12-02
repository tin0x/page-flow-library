import { useRemoveFromShelfMutation } from '@features/remove-from-shelf/api/shelfApi';
import type { AppError } from '@shared/api/supabase/createAppError';
import useAppDispatch from '@shared/lib/hooks/redux/useAppDispatch';
import { showToast } from '@shared/slices/toast/model/toastSlice';

const useRemoveFromShelf = (bookId: string, onRemoveSuccess?: () => void) => {
  const dispatch = useAppDispatch();
  const [removeFromShelf, { isLoading }] = useRemoveFromShelfMutation();

  const handleRemoveFromShelf = async () => {
    try {
      await removeFromShelf({ bookId }).unwrap();
      onRemoveSuccess?.();
    } catch (err) {
      const apiError = err as AppError;
      dispatch(showToast({ type: 'error', customMessage: apiError.message }));
    }
  };

  return { isLoading, handleRemoveFromShelf };
};

export default useRemoveFromShelf;
