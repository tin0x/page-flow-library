import BottomArrow from '@shared/assets/icons/bottom-arrow.svg?react';
import useClickOutside from '@shared/lib/hooks/ui/useClickOutside';
import cn from '@shared/lib/utils/cn';
import Dropdown from '@shared/ui/dropdown/Dropdown';
import type { SelectMenuProps } from '@shared/ui/select-menu/types';
import { useRef, useState } from 'react';

const SelectMenu = ({ className, children, navigationSlot, actionSlot }: SelectMenuProps) => {
  const selectRef = useRef<HTMLDivElement | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  useClickOutside(selectRef, () => setShowMenu(false));

  return (
    <div className={cn('relative min-w-50 text-xl', className)} ref={selectRef}>
      <button
        className={cn('flex w-full items-center justify-between bg-bg-primary gap-4 rounded-3xl px-3 py-3.5 shadow-md')}
        onClick={() => setShowMenu((prev) => !prev)}
      >
        {children}
        <BottomArrow className={cn('h-7 w-7 transition-transform duration-200', { 'rotate-180': showMenu })} />
      </button>
      <Dropdown className="top-20 w-full gap-1 flex flex-col" isOpen={showMenu}>
        <ul className="flex flex-col gap-1">{navigationSlot}</ul>
        {actionSlot}
      </Dropdown>
    </div>
  );
};

export default SelectMenu;
