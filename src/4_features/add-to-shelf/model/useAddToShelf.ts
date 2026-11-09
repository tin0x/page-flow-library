import { useAddToShelfMutation } from '@features/add-to-shelf/api/shelfApi';
import type { AppError } from '@shared/api/supabase/createAppError';

const useAddToShelf = (bookId: string) => {
  const [addToShelf, { isLoading }] = useAddToShelfMutation();

  const handleAddToShelf = async () => {
    try {
      await addToShelf({ bookId }).unwrap();
    } catch (err) {
      const apiError = err as AppError;
      console.log(apiError.message);
    }
  };

  return { isLoading, handleAddToShelf };
};

export default useAddToShelf;
