import SuccessIcon from '@shared/assets/icons/success-icon.svg?react';
import ErrorIcon from '@shared/assets/icons/alternative-error-icon.svg?react'
import WarningIcon from '@shared/assets/icons/warning-error.svg?react'

export const toastData = {
  success: {
    Icon: SuccessIcon,
    title: 'Success',
  },
  error: {
    Icon: ErrorIcon,
    title: 'Error',
  },
  warning: {
    Icon: WarningIcon,
    title: 'Warning',
  },
};
