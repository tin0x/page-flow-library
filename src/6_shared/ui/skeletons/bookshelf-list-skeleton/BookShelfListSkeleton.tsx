import type { BookShelfListSkeletonProps } from '@shared/ui/skeletons/bookshelf-list-skeleton/types';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const BookShelfListSkeleton = ({ count = 4 }: BookShelfListSkeletonProps) => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <ul className="grid grid-cols-1 gap-5 xl:grid-cols-2 2xl:grid-cols-3">
        {Array.from({ length: count }).map((_, index) => (
          <li key={index}>
            <div className="bg-bg-primary hover:shadow-accent shadow-popover flex items-stretch justify-between gap-4 rounded-2xl p-4 transition-all hover:scale-[1.01] hover:shadow-lg">
              <div className="h-60 w-40 shrink-0 rounded-xl shadow-sm">
                <Skeleton className="h-full w-full" />
              </div>
              <div className="flex flex-1 flex-col justify-between overflow-hidden">
                <div className="w-full">
                  <Skeleton className="h-full w-full p-2" borderRadius={30} />
                </div>
                <div className="flex flex-col gap-1">
                  <Skeleton count={1.5} />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-gray-400 pt-2">
                  <div className="w-1/2">
                    <Skeleton />
                  </div>
                  <div className="h-6 w-6 rounded-2xl">
                    <Skeleton />
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </SkeletonTheme>
  );
};

export default BookShelfListSkeleton;
