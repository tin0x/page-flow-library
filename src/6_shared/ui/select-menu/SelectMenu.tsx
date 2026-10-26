import BottomArrow from '@shared/assets/icons/bottom-arrow.svg?react';
import useClickOutside from '@shared/lib/hooks/ui/useClickOutside';
import cn from '@shared/lib/utils/cn';
import Dropdown from '@shared/ui/dropdown/Dropdown';
import type { SelectMenuProps } from '@shared/ui/select-menu/types';
import { useRef, useState } from 'react';

const SelectMenu = ({ children, navigationSlot, actionSlot }: SelectMenuProps) => {
  const selectRef = useRef<HTMLDivElement | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  useClickOutside(selectRef, () => setShowMenu(false));

  return (
    <div className="relative" ref={selectRef}>
      <button
        className={cn('flex items-center justify-between gap-4 rounded-2xl px-3 py-3.5 text-xl shadow-md')}
        onClick={() => setShowMenu((prev) => !prev)}
      >
        {children}
        <BottomArrow className={cn('h-7 w-7 transition-transform duration-200', { 'rotate-180': showMenu })} />
      </button>
      <Dropdown className="top-auto w-full" isOpen={showMenu}>
        <ul>{navigationSlot}</ul>
        {actionSlot}
      </Dropdown>
    </div>
  );
};

export default SelectMenu;
