export type RemoveFromShelfArgs = {
  bookId: string;
};

export type RemoveFromShelfProps = {
  onRemoveSuccess?: () => void;
  onBeforeRemove?: () => void;
  buttonText?: string;
  style?: 'button' | 'icon';
  bookId: string;
};
