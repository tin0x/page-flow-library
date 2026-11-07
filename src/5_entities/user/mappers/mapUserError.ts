import { createAppError, type AppError } from '@shared/api/supabase/createAppError';
import type { PostgrestError } from '@supabase/supabase-js';

const mapProfileError = (error: PostgrestError): AppError => {
  switch (error.code) {
    case '23505':
      return createAppError(error.code, 'This username is already taken');

    case '23503':
      return createAppError(error.code, 'Related record does not exist');

    case '23502':
      return createAppError(error.code, 'Required profile fields are missing');

    case '42501':
      return createAppError(error.code, 'You do not have permission to perform this action');

    case 'PGRST116':
      return createAppError(error.code, 'Profile was not found');

    default:
      return createAppError(error.code, 'Something went wrong. Please try again');
  }
};

export default mapProfileError;
