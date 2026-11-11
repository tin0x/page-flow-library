import { createAppError } from '@shared/api/supabase/createAppError';
import type { AuthError } from '@supabase/supabase-js';

const mapRegisterError = (error: AuthError) => {
  switch (error.code) {
    case 'user_already_exists':
      return createAppError(error.status ?? 422, 'Such a user already exists.');

    case 'over_email_send_rate_limit':
      return createAppError(error.status ?? 429, 'Registration data submission limit exceeded.');

    case 'invalid_credentials':
      return createAppError(error.status ?? 400, 'Check if the data has been entered correctly.');

    default:
      return createAppError(error.status ?? 500, 'An unknown error occurred, please try again.');
  }
};

export default mapRegisterError;
