import EmptyIcon from '@shared/assets/icons/empty-icon.svg?react';
import ErrorIcon from '@shared/assets/icons/error-icon.svg?react';
import InvalidPath from '@shared/assets/icons/invalid-path-icon.svg?react';
import type { PlaceholderKeys, PlaceholderVariant } from '@shared/ui/query-placeholder/types';

export const placeholderVariants: Record<PlaceholderKeys, PlaceholderVariant> = {
  invalidPath: {
    icon: InvalidPath,
    message: 'Oops! This page could not be found.',
    buttonText: 'Return to Home',
  },
  serverError: {
    icon: ErrorIcon,
    message: 'We’re having trouble loading the data. Please try again.',
    buttonText: 'Try again',
  },
  emptyData: {
    icon: EmptyIcon,
    message: 'There’s nothing here yet.',
  },
};
