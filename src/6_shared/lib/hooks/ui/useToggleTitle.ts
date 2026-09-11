import { useEffect } from 'react';

const useToggleTitle = (value: string) => {
  useEffect(() => {
    document.title = `Page Flow | ${value}`;
  }, [value]);
};

export default useToggleTitle;
