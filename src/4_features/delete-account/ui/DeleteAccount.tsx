import useDeleteAccount from '@features/delete-account/model/useDeleteAccount';
import type { DeleteAccountProps } from '@features/delete-account/types';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';

const DeleteAccount = ({ className, beforeDeleteAccount }: DeleteAccountProps) => {
  const { onDeleteAccount, isLoading } = useDeleteAccount();

  const handleClick = beforeDeleteAccount ?? onDeleteAccount;

  return (
    <Button className={cn('bg-red-700 text-white p-3', className)} disabled={isLoading} onClick={handleClick}>
      Delete Account
    </Button>
  );
};

export default DeleteAccount;
