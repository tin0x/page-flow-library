import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const UserSelectSkeleton = () => {
  return (
    <div className="flex min-w-50 items-center justify-between gap-4 rounded-3xl px-3 py-3.5 shadow-md">
      <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
        <div className="h-10 w-10 shrink-0">
          <Skeleton className="h-full w-full" circle />
        </div>
        <div className="w-full">
          <Skeleton />
        </div>
      </SkeletonTheme>
    </div>
  );
};

export default UserSelectSkeleton;
