import type { ComponentProps } from 'react';

export type PlaceholderKeys = 'invalidPath' | 'serverError' | 'emptyData';
export type PlaceholderVariant = {
  icon: React.FC<ComponentProps<'svg'>>;
  message: string;
  buttonText?: string;
};

export type QueryPlaceholderProps = {
  type: 'serverError' | 'emptyData' | 'invalidPath';
  customMessage?: string;
  customButtonText?: string;
  onClick?: () => void;
};
