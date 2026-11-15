import cn from '@shared/lib/utils/cn';
import type { FilterCheckboxGroupProps } from '@shared/ui/filter-checkbox-group/types';

const FilterCheckboxGroup = ({ filters, selectedFilters, onSelect }: FilterCheckboxGroupProps) => {
  return (
    <ul className="flex flex-wrap gap-5">
      {filters.map((filter) => {
        const isActive = selectedFilters.includes(filter.value);

        return (
          <li key={filter.value}>
            <button
              className={cn('bg-bg-primary hover:bg-accent rounded-3xl active:scale-90 transition-transform px-3 py-3.5 shadow-md hover:text-white', {
                'bg-accent text-white': isActive,
              })}
              onClick={() => onSelect(filter.value)}
              type="button"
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
