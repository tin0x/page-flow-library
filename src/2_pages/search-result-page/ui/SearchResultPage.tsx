import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import ResultListWidget from '@widgets/result-list-widget/ui/ResultListWidget';

const SearchResultPage = () => {
  useToggleTitle('Search Result');

  return (
    <div className="flex-1">
      <ResultListWidget />
    </div>
  );
};

export default SearchResultPage;
