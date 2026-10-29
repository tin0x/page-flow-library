import AvatarStub from '@shared/assets/images/avatar-stub.webp';
import ProductStub from '@shared/assets/images/product-stub.webp';
import cn from '@shared/lib/utils/cn';
import type { ImageProps } from '@shared/ui/image/types';
import { useState } from 'react';
import Skeleton from 'react-loading-skeleton';

const stubs: Record<ImageProps['type'], string> = {
  avatar: AvatarStub,
  product: ProductStub,
};

const Image = ({ type, src, className, ...rest }: ImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [prevSrc, setPrevSrc] = useState(src);
  const [prevType, setPrevType] = useState(type);

  if (src !== prevSrc || type !== prevType) {
    setPrevSrc(src);
    setPrevType(type);
    setIsLoading(true);
    setIsError(false);
  }

  const currentImage = isError || !src ? stubs[type] : src;

  return (
    <div className={cn('relative shrink-0 overflow-hidden', className)}>
      {isLoading && (
        <div className="absolute z-10 h-full w-full">
          <Skeleton
            width="100%"
            height="100%"
            baseColor="var(--skeleton-base-color)"
            highlightColor="var(--skeleton-highlight-color)"
          />
        </div>
      )}

      <img
        className="h-full w-full object-cover"
        src={currentImage}
        {...rest}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setIsError(true);
        }}
      />
    </div>
  );
};

export default Image;
