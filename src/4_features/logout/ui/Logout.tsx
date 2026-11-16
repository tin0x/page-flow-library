import useLogout from '@features/logout/model/useLogout';
import Button from '@shared/ui/button/Button';

const Logout = () => {
  const { handleLogout, isLoading } = useLogout();

  return (
    <Button className='bg-red-600 px-2 py-2 text-white rounded-2xl' type="button" disabled={isLoading} onClick={handleLogout}>
      Logout
    </Button>
  );
};

export default Logout;
