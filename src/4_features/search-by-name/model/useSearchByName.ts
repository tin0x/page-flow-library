import { useState } from 'react';

const useSearchByName = () => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(value);
    setValue('')
  };

  return { value, setValue, handleSubmit };
};

export default useSearchByName;
