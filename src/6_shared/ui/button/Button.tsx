import cn from '@shared/lib/utils/cn';
import type { ButtonProps, ButtonStyleVariant } from '@shared/ui/button/types';

const buttonStyle: Record<ButtonStyleVariant, string> = {
  primary: 'bg-accent text-white ',
  transparent: 'bg-transparent text-accent border-2 border-accent',
  dark: 'bg-primary text-white',
};

const Button = ({ className, variant, children, ...rest }: ButtonProps) => {
  return (
    <button
      className={cn(
        'w-full cursor-pointer rounded-md p-4 font-bold transition-transform duration-300 active:scale-98 hover:scale-98 disabled:cursor-not-allowed disabled:opacity-50',
        variant ? buttonStyle[variant] : '',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
