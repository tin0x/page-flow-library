import useRemoveFromShelf from '@features/remove-from-shelf/model/useRemoveFromShelf';
import type { RemoveFromShelfProps } from '@features/remove-from-shelf/types';
import Button from '@shared/ui/button/Button';

const RemoveFromShelf = ({ bookId }: RemoveFromShelfProps) => {
  const { isLoading, handleRemoveFromShelf } = useRemoveFromShelf(bookId);

  return (
    <Button className="bg-red-700 text-white w-full" onClick={handleRemoveFromShelf} disabled={isLoading}>
      Remove From Shelf
    </Button>
  );
};

export default RemoveFromShelf;
