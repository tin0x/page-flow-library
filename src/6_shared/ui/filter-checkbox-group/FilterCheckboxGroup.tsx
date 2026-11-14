import cn from '@shared/lib/utils/cn';
import type { FilterCheckboxGroupProps } from '@shared/ui/filter-checkbox-group/types';

const FilterCheckboxGroup = ({ filters, selectedFilters, onSelect }: FilterCheckboxGroupProps) => {
  return (
    <ul className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = selectedFilters.includes(filter.value);

        return (
          <li key={filter.value}>
            <button
              className={cn('rounded-3xl px-3 py-3.5 shadow-md', {
                'bg-accent': isActive,
              })}
              onClick={() => onSelect(filter.value)}
            >
              {filter.title}
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default FilterCheckboxGroup;
