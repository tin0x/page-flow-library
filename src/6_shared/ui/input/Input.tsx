import EyeClosedIcon from '@shared/assets/icons/eye-closed-icon.svg?react';
import EyeIcon from '@shared/assets/icons/eye-icon.svg?react';
import cn from '@shared/lib/utils/cn';
import type { InputProps } from '@shared/ui/input/types';
import { forwardRef, useState } from 'react';

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, isPassword, ...rest }, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const type = isPassword ? 'password' : 'text';

  return (
    <div className={cn('relative w-full', className)}>
      <input
        className="border-secondary outline-accent text-primary w-full rounded-md border-2 p-4 pr-14 focus:outline-2"
        type={showPassword ? 'text' : type}
        ref={ref}
        {...rest}
      />
      {isPassword && (
        <button
          className="text-primary absolute top-1/2 right-5 -translate-y-1/2 cursor-pointer"
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? <EyeClosedIcon className="h-6.5 w-6.5" /> : <EyeIcon className="h-6.5 w-6.5" />}
        </button>
      )}
    </div>
  );
});

export default Input;
