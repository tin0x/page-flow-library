import BookItemSkeleton from '@shared/ui/skeletons/book-item-skeleton/BookItemSkeleton';
import type { BookSliderSkeletonProps } from '@shared/ui/skeletons/book-slider-skeleton/types';
import useEmblaCarousel from 'embla-carousel-react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';

const BookSliderSkeleton = ({ numberOfElements = 10 }: BookSliderSkeletonProps) => {
  const [emblaRef] = useEmblaCarousel({ loop: false, dragFree: true });

  return (
    <SkeletonTheme baseColor="var(--skeleton-base-color)" highlightColor="var(--skeleton-highlight-color)">
      <div className="flex flex-col gap-5 lg:gap-10">
        <Skeleton className="py-1" count={0.2} />
        <div className="overflow-hidden" ref={emblaRef}>
          <ul className="flex touch-pan-y touch-pinch-zoom gap-5 lg:gap-10 select-none">
            {Array.from({ length: numberOfElements }).map((_, i) => (
              <li className="min-w-0 shrink-0 grow-0 basis-40 lg:basis-50" key={i}>
                <BookItemSkeleton
                  className="flex-col gap-5 transition-transform duration-300 hover:scale-97"
                  imageClass="w-full h-[215px]"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SkeletonTheme>
  );
};

export default BookSliderSkeleton;
