import cn from '@shared/lib/utils/cn';
import { tableHeaders } from '@shared/ui/table-header/constants';
import type { TableHeaderProps } from '@shared/ui/table-header/types';

const TableHeader = ({ className }: TableHeaderProps) => {
  return (
    <ul className={cn(className, 'grid grid-cols[1fr] sm:grid-cols-[2fr_1fr] text-center text-xl md:grid-cols-[3fr_1fr_1fr_1fr]')}>
      {tableHeaders.map((title) => (
        <li className={cn('border-b-2 pb-3', title.className)} key={title.label}>
          {title.label}
        </li>
      ))}
    </ul>
  );
};

export default TableHeader;
