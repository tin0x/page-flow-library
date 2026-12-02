import type { CurrentBookInShelf } from '@entities/shelf';
import { useAddToShelfMutation } from '@features/add-to-shelf/api/shelfApi';
import type { AppError } from '@shared/api/supabase/createAppError';
import useAppDispatch from '@shared/lib/hooks/redux/useAppDispatch';
import { showToast } from '@shared/slices/toast/model/toastSlice';

const useAddToShelf = (currentBook: CurrentBookInShelf) => {
  const dispatch = useAppDispatch();
  const [addToShelf, { isLoading }] = useAddToShelfMutation();

  const handleAddToShelf = async () => {
    try {
      await addToShelf({ currentBook }).unwrap();
    } catch (err) {
      const apiError = err as AppError;
      dispatch(showToast({ type: 'error', customMessage: apiError.message }));
    }
  };

  return { isLoading, handleAddToShelf };
};

export default useAddToShelf;
