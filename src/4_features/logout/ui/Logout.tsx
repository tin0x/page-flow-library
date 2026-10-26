import useLogout from '@features/logout/model/useLogout';
import Button from '@shared/ui/button/Button';

const Logout = () => {
  const { handleLogout, isLoading } = useLogout();

  return (
    <Button type="button" disabled={isLoading} onClick={handleLogout}>
      Logout
    </Button>
  );
};

export default Logout;
