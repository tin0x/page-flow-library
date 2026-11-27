import type { PrintDateState } from '@features/print-date/types';
import getPrintDate from '@features/print-date/utils/getPrintDate';
import { useEffect, useState } from 'react';

const usePrintDate = (delay: number) => {
  const [currentDate, setCurrentDate] = useState<PrintDateState>(() => getPrintDate(new Date()));

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentDate(getPrintDate(new Date()));
    }, delay);

    return () => clearInterval(id);
  }, [delay]);

  return currentDate;
};

export default usePrintDate;
