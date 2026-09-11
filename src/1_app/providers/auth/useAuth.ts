import AuthContext from '@app/providers/auth/context';
import { useContext } from 'react';

const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('The authorization context is not available in this component; check its nesting.');
  }

  return context;
};

export default useAuth;
