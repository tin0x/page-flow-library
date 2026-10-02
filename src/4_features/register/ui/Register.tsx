import useRegister from '@features/register/model/useRegister';
import { RegisterSchema, type RegisterForm } from '@features/register/schemas/RegisterSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';
import Input from '@shared/ui/input/Input';
import { useForm } from 'react-hook-form';

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterForm>({ mode: 'onSubmit', reValidateMode: 'onChange', resolver: zodResolver(RegisterSchema) });

  const { onSubmit } = useRegister();

  return (
    <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
      <fieldset className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 font-bold min-h-30">
          <label htmlFor="name">Full Name</label>
          <Input placeholder="Enter your full name" autoComplete="name" id="name" {...register('name')} />
          {errors.name?.message && <small className={cn('text-accent font-bold')}>{errors.name.message}</small>}
        </div>
        <div className="flex flex-col gap-2 font-bold min-h-30">
          <label htmlFor="email">Email</label>
          <Input placeholder="Enter your email" autoComplete="email" id="email" {...register('email')} />
          {errors.email?.message && <small className={cn('text-accent font-bold')}>{errors.email.message}</small>}
        </div>
        <div className="flex flex-col gap-2 font-bold min-h-30">
          <label htmlFor="new-password">Password</label>
          <Input
            type="password"
            placeholder="Enter your password"
            autoComplete="new-password"
            id="new-password"
            {...register('newPassword')}
          />
          {errors.newPassword?.message && (
            <small className={cn('text-accent font-bold')}>{errors.newPassword.message}</small>
          )}
        </div>
        <div className="flex flex-col gap-2 font-bold min-h-30">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <Input
            type="password"
            placeholder="Confirm your password"
            autoComplete="new-password"
            id="confirmPassword"
            {...register('confirmPassword')}
          />
          {errors.confirmPassword?.message && (
            <small className={cn('text-accent font-bold')}>{errors.confirmPassword.message}</small>
          )}
        </div>
        <Button variant="primary" type="submit" disabled={!isValid}>
          Register
        </Button>
      </fieldset>
    </form>
  );
};

export default Register;
