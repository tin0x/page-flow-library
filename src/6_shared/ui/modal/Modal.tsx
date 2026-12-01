import useClickOutside from '@shared/lib/hooks/ui/useClickOutside';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';
import type { ModalProps } from '@shared/ui/modal/types';
import { useRef } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({ className, customMessage, actionSlot, onCancel }: ModalProps) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  useClickOutside(modalRef, () => onCancel());
  const message = customMessage ? customMessage : 'Are you sure you want to perform this action?';

  return createPortal(
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/50 px-4">
      <div
        className={cn(
          'bg-bg-primary flex md:min-h-1/4 w-full flex-col justify-between gap-10 rounded-2xl px-6 py-10 md:w-1/2 2xl:w-1/3',
          className,
        )}
        ref={modalRef}
      >
        <div className="text-center text-xl font-bold">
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
