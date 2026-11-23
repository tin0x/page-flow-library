import { createAppError, type AppError } from '@shared/api/supabase/createAppError';
import type { AuthError } from '@supabase/supabase-js';

const mapAuthError = (error: AuthError): AppError => {
  switch (error.code) {
    case 'email_exists':
      return createAppError(error.code, 'This email is already in use');

    case 'same_password':
      return createAppError(error.code, 'New password must be different from the old one');

    case 'weak_password':
      return createAppError(error.code, 'Password is too weak');

    case 'user_not_found':
      return createAppError(error.code, 'User was not found');

    case 'session_not_found':
    case 'refresh_token_not_found':
      return createAppError(error.code, 'Your session has expired. Please sign in again');

    case 'over_request_rate_limit':
    case 'over_email_send_rate_limit':
      return createAppError(error.code, 'Too many requests. Please try again later');

    default:
      return createAppError(error.code ?? 'auth_error', error.message || 'Something went wrong. Please try again');
  }
};

export default mapAuthError;
