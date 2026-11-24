import { mapAuthError, mapUserError } from '@entities/user';
import type { UpdateUserArgs } from '@features/update-profile/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const userApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    updateProfile: builder.mutation<void, UpdateUserArgs>({
      async queryFn({ auth, user }) {
        if (auth) {
          const { error: authError } = await supabase.auth.updateUser(auth);

          if (authError) {
            return {
              error: mapAuthError(authError),
            };
          }
        }

        if (user) {
          const { error: userError } = await supabase.from('users').update(user).eq('id', user?.id);

          if (userError) {
            return {
              error: mapUserError(userError),
            };
          }
        }

        return {
          data: undefined,
        };
      },
      invalidatesTags: [{ type: 'User', id: 'ID' }],
    }),
  }),
});

export const { useUpdateProfileMutation } = userApi;
