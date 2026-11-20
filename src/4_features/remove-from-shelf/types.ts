export type RemoveFromShelfArgs = {
  bookId: string;
};

export type RemoveFromShelfProps = {
  onRemoveSuccess?: () => void;
  onBeforeRemove?: () => void;
  style?: 'button' | 'icon';
  bookId: string;
};
