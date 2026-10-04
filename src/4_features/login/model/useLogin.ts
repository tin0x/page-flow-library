import type { LoginForm } from '@features/login/schemas/LoginSchema';

const useLogin = () => {
  const onSubmit = ({ email, password }: LoginForm) => {
    console.log(email, password);
  };

  return { onSubmit };
};

export default useLogin;
