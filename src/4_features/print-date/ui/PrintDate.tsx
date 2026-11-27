import usePrintDate from '@features/print-date/model/usePrintDate';
import type { PrintDateProps } from '@features/print-date/types';
import CalendarIcon from '@shared/assets/icons/calendar-icon.svg?react';
import ClockIcon from '@shared/assets/icons/clock-icon.svg?react';
import cn from '@shared/lib/utils/cn';

const PrintDate = ({ className }: PrintDateProps) => {
  const { time, date } = usePrintDate(60000);

  return (
    <div
      className={cn(
        'font-digital bg-bg-primary rounded-3xl px-5 py-3.5 text-2xl font-bold shadow-md',
        className,
      )}
    >
      <ul className="flex justify-center gap-10">
        <li>
          <div className="flex items-center gap-4">
            <ClockIcon className="text-accent h-7 w-7 shrink-0" />
            <span className='text-nowrap'>{time}</span>
          </div>
        </li>
        <li>
          <div className="flex items-center gap-4">
            <CalendarIcon className="text-accent h-7 w-7 shrink-0" />
            <span className='text-nowrap'>{date}</span>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default PrintDate;
