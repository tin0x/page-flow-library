import useLogout from '@features/logout/model/useLogout';
import type { LogoutProps } from '@features/logout/types';
import Button from '@shared/ui/button/Button';

const Logout = ({ onBeforeLogout }: LogoutProps) => {
  const { handleLogout, isLoading } = useLogout();

  const handleClick = onBeforeLogout ?? handleLogout;

  return (
    <Button
      className="rounded-2xl bg-red-700 px-2 py-2 text-white"
      type="button"
      disabled={isLoading}
      onClick={handleClick}
    >
      Logout
    </Button>
  );
};

export default Logout;
