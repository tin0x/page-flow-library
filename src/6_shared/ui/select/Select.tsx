import BottomArrow from '@shared/assets/icons/bottom-arrow.svg?react';
import CheckIcon from '@shared/assets/icons/check-icon.svg?react';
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
        className="bg-bg-primary flex w-full justify-between gap-2 rounded-3xl px-3 py-3.5 shadow-md"
        onClick={() => setShowSelect((prev) => !prev)}
        type="button"
      >
        {currentTitle || title}
        <BottomArrow className={cn('h-7 w-7 transition-transform duration-200', { 'rotate-180': showSelect })} />
      </button>
      <Dropdown className="top-20 w-full px-2" isOpen={showSelect}>
        <ul className="flex flex-col gap-1">
          {options.map((option) => (
            <li key={option.value}>
              <button
                className={cn(
                  'hover:bg-accent flex w-full items-center justify-between rounded-2xl px-2 py-2 text-left hover:text-white',
                  {
                    'bg-accent text-white': selectedValue === option.value,
                  },
                )}
                type="button"
                onClick={() => {
                  onSelect(option.value);
                  setShowSelect(false);
                }}
              >
                {option.title}
                <CheckIcon
                  className={cn('hidden h-7 w-7', {
                    block: selectedValue === option.value,
                  })}
                />
              </button>
            </li>
          ))}
        </ul>
      </Dropdown>
    </div>
  );
};

export default Select;
