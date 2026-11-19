import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';
import type { ModalProps } from '@shared/ui/modal/types';
import { createPortal } from 'react-dom';

const Modal = ({ className, customMessage, actionSlot, onCancel }: ModalProps) => {
  const message = customMessage ? customMessage : 'Are you sure you want to perform this action?';

  return createPortal(
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/50">
      <div className={cn('flex min-h-1/3 w-1/2 flex-col justify-between gap-4 rounded-2xl px-6 py-10 bg-bg-primary', className)}>
        <div className="text-xl font-bold text-center">
          <p>{message}</p>
        </div>
        <div className="flex justify-between gap-2">
          {actionSlot}
          <Button variant="dark" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    </div>,
    document.querySelector('#modal-root')!,
  );
};

export default Modal;
