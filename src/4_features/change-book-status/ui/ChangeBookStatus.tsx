import useChangeBookStatus from '@features/change-book-status/model/useChangeBookStatus';
import type { ChangeBookStatusProps } from '@features/change-book-status/types';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';

const statusButton: Record<string, string> = {
  all: 'bg-tab-all',
  reading: 'bg-tab-reading',
  finished: 'bg-tab-finished',
  favorites: 'bg-tab-favorites',
};

const ChangeBookStatus = ({ status, bookId, children }: ChangeBookStatusProps) => {
  const { handleChangeStatus, isLoading } = useChangeBookStatus({ status, bookId });

  return (
    <Button className={cn(`bg-tab-text ${statusButton[status]}`)} disabled={isLoading} onClick={handleChangeStatus}>
      {children}
    </Button>
  );
};

export default ChangeBookStatus;
