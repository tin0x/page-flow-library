import { useRemoveFromShelfMutation } from '@features/remove-from-shelf/api/shelfApi';
import type { AppError } from '@shared/api/supabase/createAppError';

const useRemoveFromShelf = (bookId: string, onRemoveSuccess?: () => void) => {
  const [removeFromShelf, { isLoading }] = useRemoveFromShelfMutation();

  const handleRemoveFromShelf = async () => {
    try {
      await removeFromShelf({ bookId }).unwrap();
      onRemoveSuccess?.();
    } catch (err) {
      const apiError = err as AppError;
      console.log(apiError.message);
    }
  };

  return { isLoading, handleRemoveFromShelf };
};

export default useRemoveFromShelf;
