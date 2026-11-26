import useSearchByName from '@features/search-by-name/model/useSearchByName';
import Input from '@shared/ui/input/Input';

const SearchByName = () => {
  const { value, handleInput, handleSubmit } = useSearchByName();

  return (
    <form onSubmit={handleSubmit}>
      <Input
        className="lg:min-w-137.5 w-max text-lg"
        value={value}
        onChange={handleInput}
        placeholder="Press the Enter key"
        isSearch
      />
    </form>
  );
};

export default SearchByName;
