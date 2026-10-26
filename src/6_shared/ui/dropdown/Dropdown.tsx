import cn from '@shared/lib/utils/cn';
import type { DropdownProps } from '@shared/ui/dropdown/types';

const Dropdown = ({ children, className, isOpen }: DropdownProps) => {
  return (
    <div
      className={cn('absolute shadow-md rounded-3xl p-5 z-100 pointer-events-none translate-y-2 opacity-0 transition-all duration-200', className, {
        'pointer-events-auto translate-y-0 opacity-100': isOpen,
      })}
    >
      {children}
    </div>
  );
};

export default Dropdown;
