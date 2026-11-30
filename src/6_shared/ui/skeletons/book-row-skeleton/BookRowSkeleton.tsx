import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const BookRowSkeleton = () => {
  return (
    <SkeletonTheme
      baseColor="var(--skeleton-base-color)"
      highlightColor="var(--skeleton-highlight-color)"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 rounded-md px-3 py-3 md:grid-cols-[2fr_1fr_1fr] xl:grid-cols-[2fr_1fr_1fr_1fr] xl:px-6">

        <div className="flex items-center gap-4 sm:gap-8">
          <div className="h-28 w-20 shrink-0 sm:h-36 sm:w-24">
            <Skeleton height="100%" containerClassName="block h-full w-full" borderRadius={5} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="h-6 w-3/4 max-w-44">
              <Skeleton height="100%" containerClassName="block h-full w-full" />
            </div>
            <div className="h-5 w-1/2 max-w-36">
              <Skeleton height="100%" containerClassName="block h-full w-full" />
            </div>
          </div>
        </div>

        <div className="hidden h-7 w-full max-w-44 justify-self-center xl:block">
          <Skeleton height="100%" containerClassName="block h-full w-full" />
        </div>

        <div className="hidden h-7 w-full max-w-44 justify-self-center md:block">
          <Skeleton height="100%" containerClassName="block h-full w-full" />
        </div>

        <div className="h-10 w-full max-w-48 justify-self-end hidden sm:block">
          <Skeleton height="100%" containerClassName="block h-full w-full" borderRadius={40} />
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default BookRowSkeleton;