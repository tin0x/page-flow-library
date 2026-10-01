import BgVector from '@shared/assets/icons/bg-vector.svg?react';
import cn from '@shared/lib/utils/cn';
import type { LayoutFormWrapperProps } from '@shared/ui/layout-form-wrapper/types';

const LayoutFormWrapper = ({ className, children }: LayoutFormWrapperProps) => {
  return (
    <div className={cn('relative flex-1 overflow-hidden', className)}>
      <BgVector className={cn('absolute -top-20 -left-10')} />
      {children}
    </div>
  );
};

export default LayoutFormWrapper;
