import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const AboutAuthorCardSkeleton = () => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <div className="flex flex-col gap-5 rounded-2xl">
        <div>
          <Skeleton className="py-1" count={0.2} />
        </div>
        <div className="flex md:flex-row flex-col-reverse w-full items-center justify-between gap-10 md:gap-30">
          <div className="text-accent flex w-full flex-col gap-6 text-xl">
            <div>
              <Skeleton count={0.4} />
            </div>
            <div>
              <Skeleton count={0.4} />
            </div>
            <div>
              <Skeleton count={0.4} />
            </div>
            <div>
              <Skeleton count={4.5} />
            </div>
          </div>
          <div className="rounded-circle h-75 w-75 shrink-0 overflow-hidden">
            <Skeleton circle className="h-full w-full" />
          </div>
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default AboutAuthorCardSkeleton;