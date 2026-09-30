import { useEffect, useState } from 'react';

const useDebounce = <T>(value: T, delay: number): T => {
  const [debounce, setDebounce] = useState<T>(value);

  useEffect(() => {
    const id = setTimeout(() => {
      setDebounce(value);
    }, delay);

    return () => clearTimeout(id);
  }, [value, delay]);

  return debounce;
};

export default useDebounce;
