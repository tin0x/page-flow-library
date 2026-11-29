import type { SliderContainerProps } from '@shared/ui/slider-container/types';
import useEmblaCarousel from 'embla-carousel-react';

const SliderContainer = ({ title, children }: SliderContainerProps) => {
  const [emblaRef] = useEmblaCarousel({ loop: false, dragFree: true });

  return (
    <div className="flex flex-col gap-5 lg:gap-10">
      {title && <h3 className="text-primary text-2xl">{title}</h3>}
      <div className="overflow-hidden py-2" ref={emblaRef}>
        <ul className="flex touch-pan-y touch-pinch-zoom gap-5 lg:gap-10 select-none">{children}</ul>
      </div>
    </div>
  );
};

export default SliderContainer;
