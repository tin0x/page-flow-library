import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const BookCardSkeleton = () => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <div className="flex gap-10">
        <div className="h-120 w-75 shrink-0 overflow-hidden rounded-xl">
          <Skeleton className="h-full w-full" />
        </div>
        <div className="flex flex-col gap-5 w-full">
          <div>
            <Skeleton className="py-1" />
          </div>
          <div>
            <Skeleton count={5.5} />
          </div>
          <div>
            <Skeleton className="py-4" />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default BookCardSkeleton;
