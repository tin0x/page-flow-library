import cn from '@shared/lib/utils/cn';
import type { TableHeaderProps } from '@shared/ui/table-header/types';

const titles = ['Title', 'Ratings', 'Category', 'Actions'];

const TableHeader = ({ className }: TableHeaderProps) => {
  return (
    <ul className={cn(className, 'grid grid-cols-[2fr_1fr_1fr_1fr] text-center text-xl')}>
      {titles.map((title) => (
        <li className="border-b-2 pb-3" key={title}>
          {title}
        </li>
      ))}
    </ul>
  );
};

export default TableHeader;
