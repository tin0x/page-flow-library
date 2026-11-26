import useChangeBookStatus from '@features/change-book-status/model/useChangeBookStatus';
import type { ChangeBookStatusProps } from '@features/change-book-status/types';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';

const statusButton: Record<string, string> = {
  all: 'bg-tab-all text-tab-all-accent',
  reading: 'bg-tab-reading text-tab-reading-accent',
  finished: 'bg-tab-finished text-tab-finished-accent',
  favorites: 'bg-tab-favorites text-tab-favorites-accent',
};

const ChangeBookStatus = ({ status, bookId, children }: ChangeBookStatusProps) => {
  const { handleChangeStatus, isLoading } = useChangeBookStatus({ status, bookId });

  return (
    <Button
      className={cn(`rounded-full border-2 py-2 text-[16px] text-white ${statusButton[status]}`)}
      disabled={isLoading}
      onClick={handleChangeStatus}
    >
      {children}
    </Button>
  );
};

export default ChangeBookStatus;
