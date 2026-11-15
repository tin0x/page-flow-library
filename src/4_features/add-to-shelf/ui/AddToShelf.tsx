import useAddToShelf from '@features/add-to-shelf/model/useAddToShelf';
import type { AddToShelfProps } from '@features/add-to-shelf/types';
import Button from '@shared/ui/button/Button';

const AddToShelf = ({ currentBook }: AddToShelfProps) => {
  const { isLoading, handleAddToShelf } = useAddToShelf(currentBook);

  return (
    <Button className="bg-accent text-white w-full" disabled={isLoading} onClick={handleAddToShelf}>
      Add To Shelf
    </Button>
  );
};

export default AddToShelf;
