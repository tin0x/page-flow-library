import EyeClosedIcon from '@shared/assets/icons/eye-closed-icon.svg?react';
import EyeIcon from '@shared/assets/icons/eye-icon.svg?react';
import cn from '@shared/lib/utils/cn';
import type { InputProps } from '@shared/ui/input/types';
import { forwardRef, useState } from 'react';
import SearchIcon from '@shared/assets/icons/search-icon.svg?react';

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { className, classNameInput, value, handleForButton, isSearch, isPassword, type: inputType = 'text', ...rest },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const type = isPassword ? (showPassword ? 'text' : 'password') : inputType;
    const isInvalid = value && value.length > 0 && value.length < 3;

    return (
      <div className={cn('relative w-full', className)}>
        <input
          {...rest}
          className={cn(
            'border-secondary outline-accent bg-bg-primary text-primary w-full rounded-3xl border-0 p-4 pr-14 shadow-md focus:outline-2',
            classNameInput,
            {
              'outline-red-600': isInvalid,
              'text-red-600': isInvalid,
            },
          )}
          type={type}
          ref={ref}
          value={value}
        />

        {isSearch && (
          <button
            className="text-accent absolute top-1/2 right-5 -translate-y-1/2 cursor-pointer disabled:opacity-50"
            disabled={!value || value.length < 3}
            type="submit"
            onClick={handleForButton}
          >
            <SearchIcon className="h-6.5 w-6.5" />
          </button>
        )}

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
  },
);

export default Input;
