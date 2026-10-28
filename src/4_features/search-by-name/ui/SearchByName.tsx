import useSearchByName from '@features/search-by-name/model/useSearchByName';
import Input from '@shared/ui/input/Input';

const SearchByName = () => {
  const { value, handleInput, handleSubmit } = useSearchByName();

  return (
    <form onSubmit={handleSubmit}>
      <Input
				className='min-w-137.5'
        value={value}
        onChange={handleInput}
        placeholder="Enter the book title and press the Enter key"
        isSearch
      />
    </form>
  );
};

export default SearchByName;
