import useSearchByName from '@features/search-by-name/model/useSearchByName';
import type { SearchByNameProps } from '@features/search-by-name/types';
import cn from '@shared/lib/utils/cn';
import Input from '@shared/ui/input/Input';

const SearchByName = ({ className }: SearchByNameProps) => {
  const { value, handleInput, handleSubmit } = useSearchByName();

  return (
    <form className={cn(className)} onSubmit={handleSubmit}>
      <Input
        className="w-full text-lg"
        value={value}
        onChange={handleInput}
        placeholder="Press the Enter key"
        isSearch
      />
    </form>
  );
};

export default SearchByName;
