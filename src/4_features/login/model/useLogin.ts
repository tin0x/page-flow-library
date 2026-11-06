import { useLoginMutation } from '@features/login/api/authApi';
import type { LoginForm } from '@features/login/schemas/LoginSchema';
import type { AppError } from '@shared/api/supabase/createAppError';
import type { UseFormSetError } from 'react-hook-form';

const useLogin = ({ setError }: { setError: UseFormSetError<LoginForm> }) => {
  const [login, { isLoading }] = useLoginMutation();

  const onSubmit = async ({ email, password }: LoginForm) => {
    try {
      await login({ email, password }).unwrap();
    } catch (err) {
      const appError = err as AppError;
      setError('root.serverError', {
        type: 'server',
        message: appError.message,
      });
    }
  };

  return { onSubmit, isLoading };
};

export default useLogin;
