import CheckIcon from '@shared/assets/icons/check-icon.svg?react';
import cn from '@shared/lib/utils/cn';
import type { CheckboxProps } from '@shared/ui/checkbox/types';
import { forwardRef } from 'react';

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({ text, ...rest }, ref) => {
  return (
    <label className="flex items-center gap-2">
      <input {...rest} ref={ref} className="peer sr-only" type="checkbox" />

      <div
        className={cn(
          'border-primary flex h-5 w-5 cursor-pointer items-center justify-center rounded-sm border-2 text-white',
          'peer-checked:bg-accent peer-checked:[&>svg]:block',
        )}
      >
        <CheckIcon className="hidden h-3.5 w-3.5" />
      </div>

      <span className="cursor-pointer select-none">{text}</span>
    </label>
  );
});

export default Checkbox;
