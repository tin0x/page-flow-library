import cn from '@shared/lib/utils/cn';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const ProfileSkeleton = () => {
  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <section className="flex flex-1 flex-col gap-5 md:flex-row md:gap-10 xl:gap-20">
        <div className={cn('flex flex-1 flex-col gap-2')}>
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-circle h-60 w-60 overflow-hidden transition-shadow">
              <Skeleton className="h-full w-full" circle />
            </div>
            <Skeleton />
          </div>

          <div className="flex min-h-30 flex-col gap-4">
            <Skeleton count={0.3} />
            <div className="border-secondary outline-accent bg-bg-primary text-primary w-full rounded-3xl border-0 shadow-md">
              <Skeleton className="h-full w-full p-4" borderRadius={20} />
            </div>
          </div>

          <div className="flex min-h-30 flex-col gap-4 font-bold">
            <Skeleton count={0.3} />
            <div className="border-secondary outline-accent bg-bg-primary text-primary w-full rounded-3xl border-0 shadow-md">
              <Skeleton className="h-full w-full p-4" borderRadius={20} />
            </div>
          </div>

          <div className="w-full">
            <Skeleton className="h-full w-full p-3" borderRadius={20} />
          </div>
        </div>
        <div className="hidden h-full w-0.5 bg-gray-300 md:block"></div>
        <div className={cn('bg-bg-primary flex w-full flex-1 flex-col gap-10 self-start rounded-2xl p-4')}>
          <Skeleton count={1.5} />
          <div className="w-full">
            <Skeleton className="h-full w-full p-3" borderRadius={20} />
          </div>
        </div>
      </section>
    </SkeletonTheme>
  );
};

export default ProfileSkeleton;
