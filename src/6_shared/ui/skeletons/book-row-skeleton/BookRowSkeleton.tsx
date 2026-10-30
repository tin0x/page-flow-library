import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const BookRowSkeleton = () => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <div className="hover:shadow-accent grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-md px-5.75 py-3.25 text-center text-lg transition-transform duration-200 hover:scale-102 hover:shadow-lg">
        <div className="flex items-center gap-12.5">
          <div className="h-35 w-25">
            <Skeleton className="h-full w-full" borderRadius={5} />
          </div>
          <div className="flex flex-col gap-5">
            <div className="h-7.5 w-43.75">
              <Skeleton className="h-full w-full" />
            </div>
            <div className="h-6 w-43.75">
              <Skeleton className="h-full w-full" />
            </div>
          </div>
        </div>
        <div className="h-7.5 w-43.75">
          <Skeleton className="h-full w-full" />
        </div>
        <div className="h-7.5 w-43.75">
          <Skeleton className="h-full w-full" />
        </div>
        <div className="h-10 w-50">
          <Skeleton className="h-full w-full" borderRadius={40} />
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default BookRowSkeleton;
