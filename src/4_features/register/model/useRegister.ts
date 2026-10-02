import type { RegisterForm } from '@features/register/schemas/RegisterSchema';

const useRegister = () => {
  const onSubmit = ({ name, email, newPassword }: RegisterForm) => {
    console.log(name, email, newPassword);
  };

  return { onSubmit };
};

export default useRegister;
