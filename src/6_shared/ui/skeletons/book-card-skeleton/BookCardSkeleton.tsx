import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const BookCardSkeleton = () => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <div className="flex flex-col gap-10 md:flex-row">
        <div className="h-120 w-full shrink-0 overflow-hidden rounded-xl sm:w-75">
          <Skeleton className="h-full w-full" />
        </div>
        <div className="flex w-full flex-col gap-5">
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
