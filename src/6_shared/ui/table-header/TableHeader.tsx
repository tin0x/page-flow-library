import cn from '@shared/lib/utils/cn';
import type { TableHeaderProps } from '@shared/ui/table-header/types';

const titles = ['Title', 'Ratings', 'Category'];

const TableHeader = ({ className }: TableHeaderProps) => {
  return (
    <ul className={cn(className, 'grid-cols-[2fr_1fr_1.5fr_auto]')}>
      {titles.map((title) => (
        <li key={title}>{title}</li>
      ))}
    </ul>
  );
};

export default TableHeader;
