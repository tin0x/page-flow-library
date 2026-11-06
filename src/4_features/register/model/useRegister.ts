import { useRegisterMutation } from '@features/register/api/authApi';
import type { RegisterForm } from '@features/register/schemas/RegisterSchema';
import type { AppError } from '@shared/api/supabase/createAppError';
import type { UseFormSetError } from 'react-hook-form';

const useRegister = ({ setError }: { setError: UseFormSetError<RegisterForm> }) => {
  const [register, { isLoading }] = useRegisterMutation();

  const onSubmit = async ({ fullName, email, confirmPassword }: RegisterForm) => {
    try {
      await register({ email, password: confirmPassword, fullName }).unwrap();
    } catch (err) {
      const apiError = err as AppError;
      setError(
        'root.serverError',
        {
          type: 'server',
          message: apiError.message,
        },
      );
    }
  };

  return { onSubmit, isLoading };
};

export default useRegister;
