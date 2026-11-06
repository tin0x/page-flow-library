import { createAppError } from '@shared/api/supabase/createAppError';
import type { AuthError } from '@supabase/supabase-js';

const mapLoginError = (error: AuthError) => {
  switch (error.code) {
    case 'invalid_credentials':
      return createAppError(error.status ?? 400, 'Incorrect email or password.');

    case 'over_request_rate_limit':
      return createAppError(error.status ?? 429, 'Too many login attempts. Please try again in a few minutes.');

    default:
      return createAppError(error.status ?? 500, 'An unexpected error occurred, please try again.');
  }
};

export default mapLoginError;
