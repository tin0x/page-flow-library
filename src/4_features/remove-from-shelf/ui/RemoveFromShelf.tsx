import useRemoveFromShelf from '@features/remove-from-shelf/model/useRemoveFromShelf';
import type { RemoveFromShelfProps } from '@features/remove-from-shelf/types';
import TrashIcon from '@shared/assets/icons/trash-icon.svg?react';
import cn from '@shared/lib/utils/cn'
import Button from '@shared/ui/button/Button';

const RemoveFromShelf = ({ style = 'button', bookId }: RemoveFromShelfProps) => {
  const { isLoading, handleRemoveFromShelf } = useRemoveFromShelf(bookId);

  return style === 'icon' ? (
    <button className={cn('text-secondary hover:text-red-500 p-1')} onClick={handleRemoveFromShelf} disabled={isLoading}>
      <TrashIcon className="h-6 w-6" />
    </button>
  ) : (
    <Button className="w-full bg-red-700 text-white" onClick={handleRemoveFromShelf} disabled={isLoading}>
      Remove From Shelf
    </Button>
  );
};

export default RemoveFromShelf;
