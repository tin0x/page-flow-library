import BottomArrow from '@shared/assets/icons/bottom-arrow.svg?react';
import useClickOutside from '@shared/lib/hooks/ui/useClickOutside';
import cn from '@shared/lib/utils/cn';
import Dropdown from '@shared/ui/dropdown/Dropdown';
import type { SelectProps } from '@shared/ui/select/types';
import { useRef, useState } from 'react';

const Select = ({ title, options, selectedValue, onSelect }: SelectProps) => {
  const [showSelect, setShowSelect] = useState(false);
  const selectRef = useRef<HTMLDivElement | null>(null);
  useClickOutside(selectRef, () => setShowSelect(false));

  const currentTitle = options.find((option) => option.value === selectedValue)?.title;

  return (
    <div className="relative min-w-50" ref={selectRef}>
      <button
        className="flex justify-between gap-2 rounded-3xl px-3 py-3.5 shadow-md"
        onClick={() => setShowSelect((prev) => !prev)}
      >
        {currentTitle || title}
        <BottomArrow className={cn('h-7 w-7 transition-transform duration-200', { 'rotate-180': showSelect })} />
      </button>
      <Dropdown isOpen={showSelect}>
        <ul className='flex flex-col'>
          {options.map((option) => (
            <li key={option.value}>
              <button className='py-2' onClick={() => onSelect(option.value)}>{option.title}</button>
            </li>
          ))}
        </ul>
      </Dropdown>
    </div>
  );
};

export default Select;
