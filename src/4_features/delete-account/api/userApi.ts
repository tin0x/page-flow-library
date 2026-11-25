import { mapAuthError, mapUserError } from '@entities/user';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const userApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    deleteAccount: builder.mutation<void, void>({
      async queryFn() {
        const { error } = await supabase.rpc('delete_own_account');

        if (error) {
          return {
            error: mapUserError(error),
          };
        }

        const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });

        if (signOutError) {
          return {
            error: mapAuthError(signOutError),
          };
        }

        return {
          data: undefined,
        };
      },
    }),
  }),
});

export const { useDeleteAccountMutation } = userApi;
