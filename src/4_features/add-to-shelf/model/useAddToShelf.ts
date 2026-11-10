import type { CurrentBookInShelf } from '@entities/shelf';
import { useAddToShelfMutation } from '@features/add-to-shelf/api/shelfApi';
import type { AppError } from '@shared/api/supabase/createAppError';

const useAddToShelf = (currentBook: CurrentBookInShelf) => {
  const [addToShelf, { isLoading }] = useAddToShelfMutation();

  const handleAddToShelf = async () => {
    try {
      await addToShelf({ currentBook }).unwrap();
    } catch (err) {
      const apiError = err as AppError;
      console.log(apiError.message);
    }
  };

  return { isLoading, handleAddToShelf };
};

export default useAddToShelf;
