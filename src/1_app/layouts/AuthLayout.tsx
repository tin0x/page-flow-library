import useScrollToTop from '@shared/lib/hooks/ui/useScrollToTop';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  useScrollToTop();

  return (
    <div className="flex flex-1 flex-col">
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
