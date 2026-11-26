import BottomArrow from '@shared/assets/icons/bottom-arrow.svg?react';
import useClickOutside from '@shared/lib/hooks/ui/useClickOutside';
import cn from '@shared/lib/utils/cn';
import Dropdown from '@shared/ui/dropdown/Dropdown';
import type { SelectMenuProps } from '@shared/ui/select-menu/types';
import { useRef, useState } from 'react';

const SelectMenu = ({ className, buttonStyle, selectSlot, children, actionSlot }: SelectMenuProps) => {
  const selectRef = useRef<HTMLDivElement | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  useClickOutside(selectRef, () => setShowMenu(false));

  return (
    <div className={cn('relative min-w-50 text-xl', className)} ref={selectRef}>
      <button
        className={cn(
          'bg-bg-primary flex w-full items-center justify-between gap-4 rounded-3xl px-3 py-3.5 shadow-md',
          buttonStyle,
        )}
        onClick={() => setShowMenu((prev) => !prev)}
      >
        {selectSlot}
        <BottomArrow className={cn('h-7 w-7 shrink-0 transition-transform duration-200', { 'rotate-180': showMenu })} />
      </button>
      <Dropdown className="top-20 right-0 lg:left-0 flex w-70 lg:w-full flex-col gap-1" isOpen={showMenu}>
        <ul className="flex flex-col gap-1">{children}</ul>
        {actionSlot}
      </Dropdown>
    </div>
  );
};

export default SelectMenu;
