import cn from '@shared/lib/utils/cn';
import BookRowSkeleton from '@shared/ui/skeletons/book-row-skeleton/BookRowSkeleton';
import PaginationSkeleton from '@shared/ui/skeletons/pagination-skeleton/PaginationSkeleton';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const tableHeaders = [
  { className: '' },
  { className: 'hidden md:block' },
  { className: 'hidden md:block' },
  { className: 'hidden sm:block' },
];

const ResultListSkeleton = ({ listCount = 4 }) => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <div className="flex flex-col gap-10">
        <div className="h-10 w-60">
          <Skeleton height="100%" containerClassName="block h-full w-full" />
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:grid-cols-[2fr_1fr_1fr_1fr]">
          {tableHeaders.map(({ className }, index) => (
            <li className={cn('h-6', className)} key={index}>
              <Skeleton height="100%" containerClassName="block h-full w-full" />
            </li>
          ))}
        </ul>

        <ul className="flex flex-col gap-4">
          {Array.from({ length: listCount }).map((_, index) => (
            <li key={index}>
              <BookRowSkeleton />
            </li>
          ))}
        </ul>

        <PaginationSkeleton />
      </div>
    </SkeletonTheme>
  );
};

export default ResultListSkeleton;
