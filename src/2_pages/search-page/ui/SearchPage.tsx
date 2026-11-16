import SearchByFilters from '@features/search-by-filters/ui/SearchByFilters';
import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import ResultListWidget from '@widgets/result-list-widget/ui/ResultListWidget';

const SearchPage = () => {
  useToggleTitle('Search');

  return (
    <div className="flex flex-1 flex-col gap-20">
      <SearchByFilters />
      <ResultListWidget />
    </div>
  );
};

export default SearchPage;
