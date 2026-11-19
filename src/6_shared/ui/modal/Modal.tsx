import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';
import type { ModalProps } from '@shared/ui/modal/types';

const Modal = ({ className, customMessage, onConfirm, onCancel }: ModalProps) => {
  const message = customMessage ? customMessage : 'Are you sure you want to perform this action?';

  return (
    <div className="fixed inset-0">
      <div className={cn('flex min-h-1/3 w-1/2 flex-col gap-4 rounded-2xl p-4', className)}>
        <div className="text-lg">
          <p>{message}</p>
        </div>
        <div className="flex justify-between gap-2">
          <Button variant="primary" onClick={onConfirm}>
            Confirm
          </Button>
          <Button variant="dark" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
