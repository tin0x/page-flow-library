import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const useSearchByName = () => {
  const [value, setValue] = useState('');
  const navigate = useNavigate();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const currentValue = e.currentTarget.value;

    const formattedValue = currentValue
      .trimStart()
      .replace(/[^A-Z0-9-\s]/gi, '')
      .replace(/\s{2,}/g, ' ');

    setValue(formattedValue);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = value.trim().toLocaleLowerCase();

    if (!query || query.length < 3) return;

    const params = new URLSearchParams();
    params.set('q', query);

    setValue('');

    navigate(`/search-result?${params}&page=1&limit=10`);
  };

  return { value, setValue, handleInput, handleSubmit };
};

export default useSearchByName;
