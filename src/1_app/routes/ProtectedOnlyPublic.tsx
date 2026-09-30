import useAuth from '@app/providers/auth/useAuth';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedOnlyPublic = () => {
  const { isAuth } = useAuth();

  if (isAuth) {
    return <Navigate to="/home" />;
  }

  return <Outlet />;
};

export default ProtectedOnlyPublic;
