import { filterOptions, selectOptions } from '@features/search-by-filters/constants';
import useSearchByFilters from '@features/search-by-filters/model/useSearchByFilters';
import Button from '@shared/ui/button/Button';
import FilterCheckboxGroup from '@shared/ui/filter-checkbox-group/FilterCheckboxGroup';
import Input from '@shared/ui/input/Input';
import Select from '@shared/ui/select/Select';

const SearchByFilters = () => {
  const { filters, handleInput, handleSelect, handleFilter, handleSubmit, isValid } = useSearchByFilters();

  return (
    <form className="flex flex-col gap-8 text-lg" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-5 xl:flex-row xl:gap-10">
        <Input
          className="w-full sm:min-w-137.5"
          onChange={handleInput}
          value={filters.search}
          placeholder="Press the Enter key"
        />
        <Select title="Sorted By" options={selectOptions} selectedValue={filters.sort} onSelect={handleSelect} />
      </div>
      <div className="flex flex-col justify-between gap-10 sm:flex-row">
        <FilterCheckboxGroup filters={filterOptions} selectedFilters={filters.filters} onSelect={handleFilter} />
        <Button
          className="w-full scale-none duration-initial active:scale-95 sm:w-max"
          disabled={!isValid}
          variant="primary"
          type="submit"
        >
          Apply
        </Button>
      </div>
    </form>
  );
};

export default SearchByFilters;
