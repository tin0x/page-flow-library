import AvatarStub from '@shared/assets/images/avatar-stub.webp';
import ProductStub from '@shared/assets/images/product-stub.webp';
import cn from '@shared/lib/utils/cn';
import type { ImageProps } from '@shared/ui/image/types';
import { useState } from 'react';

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
        <div className="absolute inset-0 z-10 animate-pulse rounded-[inherit] bg-(--skeleton-base-color)" />
      )}

      <img
        className={cn('block h-full w-full object-cover', {
          invisible: isLoading,
        })}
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
