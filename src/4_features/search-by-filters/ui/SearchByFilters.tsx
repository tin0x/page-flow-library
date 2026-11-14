import { filterOptions, selectOptions } from '@features/search-by-filters/constants';
import useSearchByFilters from '@features/search-by-filters/model/useSearchByFilters';
import Button from '@shared/ui/button/Button';
import FilterCheckboxGroup from '@shared/ui/filter-checkbox-group/FilterCheckboxGroup';
import Input from '@shared/ui/input/Input';
import Select from '@shared/ui/select/Select';

const SearchByFilters = () => {
  const { filters, handleInput, handleSelect, handleFilter, handleSubmit } = useSearchByFilters();

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex">
        <Input className="min-w-137.5" onChange={handleInput} placeholder="Press the Enter key" isSearch />
        <Select title="Sorted By" options={selectOptions} selectedValue={filters.sort} onSelect={handleSelect} />
      </div>
      <FilterCheckboxGroup filters={filterOptions} selectedFilters={filters.filters} onSelect={handleFilter} />
      <Button variant="primary" type="submit">
        Apply
      </Button>
    </form>
  );
};

export default SearchByFilters;
