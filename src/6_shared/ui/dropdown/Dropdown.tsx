import cn from '@shared/lib/utils/cn';
import type { DropdownProps } from '@shared/ui/dropdown/types';

const Dropdown = ({ children, className, isOpen }: DropdownProps) => {
  return (
    <div
      className={cn(
        'bg-bg-primary shadow-popover pointer-events-none absolute z-100 translate-y-2 rounded-3xl p-5 opacity-0 transition-all duration-200',
        className,
        {
          'pointer-events-auto translate-y-0 opacity-100': isOpen,
        },
      )}
    >
      {children}
    </div>
  );
};

export default Dropdown;
