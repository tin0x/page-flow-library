export type InitialState = {
  type: 'success' | 'error' | 'warning';
  customMessage?: string;
  isOpen: boolean;
};
