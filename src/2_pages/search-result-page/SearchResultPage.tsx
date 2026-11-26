import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import BackButton from '@shared/ui/back-button/BackButton';
import ResultListWidget from '@widgets/result-list-widget';

const SearchResultPage = () => {
  useToggleTitle('Search Result');

  return (
    <div className="flex flex-1 flex-col gap-10">
      <BackButton />
      <ResultListWidget />
    </div>
  );
};

export default SearchResultPage;
