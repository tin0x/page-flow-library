import useLogin from '@features/login/model/useLogin';
import { LoginSchema, type LoginForm } from '@features/login/schemas/LoginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';
import Input from '@shared/ui/input/Input';
import { useForm } from 'react-hook-form';

const Login = () => {
  const {
    register,
    setError,
    handleSubmit,
    clearErrors,
    formState: { errors, isValid },
  } = useForm<LoginForm>({ mode: 'onSubmit', reValidateMode: 'onChange', resolver: zodResolver(LoginSchema) });

  const { onSubmit, isLoading } = useLogin({ setError });

  return (
    <form
      className="w-full"
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => {
        if (errors.root) {
          clearErrors('root');
        }
      }}
    >
      <fieldset className="flex flex-col gap-4">
        <div className="flex min-h-30 flex-col gap-2 font-bold">
          <label htmlFor="email">Email</label>
          <Input placeholder="Enter your email" autoComplete="email" id="email" {...register('email')} />
          {errors.email?.message && <small className={cn('text-accent font-bold')}>{errors.email.message}</small>}
        </div>
        <div className="flex min-h-30 flex-col gap-2 font-bold">
          <label htmlFor="current-password">Password</label>
          <Input
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            id="current-password"
            isPassword
            {...register('password')}
          />
          {errors.password?.message && <small className={cn('text-accent font-bold')}>{errors.password.message}</small>}
        </div>
        <div className="h-5">
          {errors?.root?.serverError?.message && (
            <small className={cn('text-accent font-bold')}>{errors?.root?.serverError?.message}</small>
          )}
        </div>
        <Button variant="primary" type="submit" disabled={!isValid || isLoading}>
          Login
        </Button>
      </fieldset>
    </form>
  );
};

export default Login;
