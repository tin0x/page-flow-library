import useSearchByName from '@features/search-by-name/model/useSearchByName';
import Input from '@shared/ui/input/Input';

const SearchByName = () => {
  const { value, setValue, handleSubmit } = useSearchByName();

  return (
    <form onSubmit={handleSubmit}>
      <Input
				className='min-w-137.5'
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.currentTarget.value)}
        placeholder="Search"
        isSearch
      />
    </form>
  );
};

export default SearchByName;
