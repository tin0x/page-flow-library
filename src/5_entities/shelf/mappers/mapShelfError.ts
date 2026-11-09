import { createAppError } from '@shared/api/supabase/createAppError';
import type { PostgrestError } from '@supabase/supabase-js';

const mapShelfError = (error: PostgrestError) => {
  switch (error.code) {
    case '23505':
      return createAppError(error.code, 'Book already exists on your shelf');

    case '23503':
      return createAppError(error.code, 'Related book does not exist');

    case '23502':
      return createAppError(error.code, 'Required field is missing');

    case '42501':
      return createAppError(error.code, 'You do not have permission to access this shelf');

    case 'PGRST116':
      return createAppError(error.code, 'Shelf record was not found');

    default:
      return createAppError(error.code, 'Failed to process shelf request');
  }
};

export default mapShelfError;
