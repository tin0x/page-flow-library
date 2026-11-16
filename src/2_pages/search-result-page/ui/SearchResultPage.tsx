import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import BackButton from '@shared/ui/back-button/BackButton';
import ResultListWidget from '@widgets/result-list-widget/ui/ResultListWidget';

const SearchResultPage = () => {
  useToggleTitle('Search Result');

  return (
    <div className="flex-1 gap-10 flex flex-col">
      <BackButton />
      <ResultListWidget />
    </div>
  );
};

export default SearchResultPage;
