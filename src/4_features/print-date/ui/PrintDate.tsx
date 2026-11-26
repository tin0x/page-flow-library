import usePrintDate from '@features/print-date/model/usePrintDate';
import CalendarIcon from '@shared/assets/icons/calendar-icon.svg?react';
import ClockIcon from '@shared/assets/icons/clock-icon.svg?react';

const PrintDate = () => {
  const { time, date } = usePrintDate(60000);

  return (
    <div className="font-digital bg-bg-primary hidden rounded-3xl px-13 py-3.5 text-2xl font-bold shadow-md lg:block">
      <ul className="flex justify-between gap-10">
        <li>
          <div className="flex items-center gap-4">
            <ClockIcon className="text-accent h-7 w-7" />
            <span>{time}</span>
          </div>
        </li>
        <li>
          <div className="flex items-center gap-4">
            <CalendarIcon className="text-accent h-7 w-7" />
            <span>{date}</span>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default PrintDate;
