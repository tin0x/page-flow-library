// LayoutFormWrapper.tsx
import BgVector from '@shared/assets/icons/bg-vector.svg?react';
import cn from '@shared/lib/utils/cn';
import type { LayoutFormWrapperProps } from '@shared/ui/layout-form-wrapper/types';

const LayoutFormWrapper = ({ className, children }: LayoutFormWrapperProps) => {
  return (
    <div className={cn('relative flex flex-1 flex-col', className)}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <BgVector className="absolute -top-20 -left-10" />
      </div>
      {children}
    </div>
  );
};

export default LayoutFormWrapper;