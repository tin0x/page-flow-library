import BookRowSkeleton from '@shared/ui/skeletons/book-row-skeleton/BookRowSkeleton';
import PaginationSkeleton from '@shared/ui/skeletons/pagination-skeleton/PaginationSkeleton';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const ResultListSkeleton = ({ listCount = 4 }) => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <div className="flex flex-col gap-10">
        <div className="h-10 w-60">
          <Skeleton className="h-full w-full" />
        </div>
        <ul className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-30">
          {Array.from({ length: 4 }).map((_, index) => (
            <li key={index}>
              <div className="h-6">
                <Skeleton className="h-full" />
              </div>
            </li>
          ))}
        </ul>
        <ul>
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
