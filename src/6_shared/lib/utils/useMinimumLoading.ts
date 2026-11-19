import { useEffect, useState } from 'react';

const useMinimumLoading = (isLoading: boolean, minDuration: number) => {
  const [showLoading, setShowLoading] = useState(isLoading);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (isLoading) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowLoading(true);
    } else {
      timeout = setTimeout(() => {
        setShowLoading(false);
      }, minDuration);
    }

    return () => clearTimeout(timeout);
  }, [isLoading, minDuration]);

  return showLoading;
};

export default useMinimumLoading;
