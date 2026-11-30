import Skeleton from 'react-loading-skeleton';

const PaginationSkeleton = () => {
  return (
    <div className="flex justify-center">
      <div className="h-14 lg:h-16 xl:h-18 w-100">
        <Skeleton
          borderRadius={30}
          className="h-full w-full"
          baseColor="var(--skeleton-base-color)"
          highlightColor="var(--skeleton-highlight-color)"
        />
      </div>
    </div>
  );
};

export default PaginationSkeleton;
