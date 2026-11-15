import SearchByFilters from '@features/search-by-filters/ui/SearchByFilters';
import ResultListWidget from '@widgets/result-list-widget/ui/ResultListWidget';

const SearchPage = () => {
  return (
    <div className="flex flex-col gap-20 flex-1">
      <SearchByFilters />
      <ResultListWidget />
    </div>
  );
};

export default SearchPage;
