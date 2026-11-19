export type ModalProps = {
  className?: string;
  customMessage?: string;
  actionSlot: React.ReactNode;
  onCancel: () => void;
};
