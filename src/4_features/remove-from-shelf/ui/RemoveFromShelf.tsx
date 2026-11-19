import useRemoveFromShelf from '@features/remove-from-shelf/model/useRemoveFromShelf';
import type { RemoveFromShelfProps } from '@features/remove-from-shelf/types';
import TrashIcon from '@shared/assets/icons/trash-icon.svg?react';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';

const RemoveFromShelf = ({ buttonText, style = 'button', bookId, onBeforeRemove, onRemoveSuccess }: RemoveFromShelfProps) => {
  const { isLoading, handleRemoveFromShelf } = useRemoveFromShelf(bookId, onRemoveSuccess);

  const handleClick = onBeforeRemove ?? handleRemoveFromShelf;

  return style === 'icon' ? (
    <button
      className={cn('text-secondary p-1 hover:text-red-500')}
      onClick={handleClick}
      disabled={isLoading}
    >
      <TrashIcon className="h-6 w-6" />
    </button>
  ) : (
    <Button className="w-full bg-red-700 text-white" onClick={handleClick} disabled={isLoading}>
      {buttonText ?? 'Remove From Shelf'}
    </Button>
  );
};

export default RemoveFromShelf;
