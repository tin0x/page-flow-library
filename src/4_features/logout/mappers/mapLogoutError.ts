import { createAppError } from '@shared/api/supabase/createAppError';
import type { AuthError } from '@supabase/supabase-js';

const mapLogoutError = (error: AuthError) => {
  switch (error.code) {
    default:
      return createAppError(error.status ?? 500, 'Failed to sign out of the account');
  }
};

export default mapLogoutError;
