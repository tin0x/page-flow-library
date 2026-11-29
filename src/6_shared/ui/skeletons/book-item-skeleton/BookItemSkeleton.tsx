import cn from '@shared/lib/utils/cn';
import type { BookItemSkeletonProps } from '@shared/ui/skeletons/book-item-skeleton/types';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const BookItemSkeleton = ({ className, imageClass }: BookItemSkeletonProps) => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <div className={cn('bg-bg-primary flex items-center gap-12.5 rounded-2xl p-2 lg:p-4', className)}>
        <div className={cn('h-35 w-25 shrink-0 rounded-md', imageClass)}>
          <Skeleton className="h-full w-full" />
        </div>
        <div className="flex w-full min-w-0 flex-col gap-1 lg:gap-2">
          <Skeleton />
          <Skeleton />
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default BookItemSkeleton;
