import cn from '@shared/lib/utils/cn';
import type { FilterCheckboxGroupProps } from '@shared/ui/filter-checkbox-group/types';

const FilterCheckboxGroup = ({ filters, selectedFilters, onSelect }: FilterCheckboxGroupProps) => {
  return (
    <ul className="flex flex-wrap justify-center sm:justify-stretch gap-5">
      {filters.map((filter) => {
        const isActive = selectedFilters.includes(filter.value);

        return (
          <li key={filter.value}>
            <button
              className={cn(
                'bg-bg-primary hover:bg-accent rounded-3xl px-3 py-3.5 shadow-md transition-transform hover:text-white active:scale-90',
                {
                  'bg-accent text-white': isActive,
                },
              )}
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
