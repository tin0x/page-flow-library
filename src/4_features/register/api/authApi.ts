import mapRegisterError from '@features/register/mappers/mapRegisterError';
import type { RegisterArgs } from '@features/register/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const authApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<void, RegisterArgs>({
      async queryFn({ email, password, fullName }) {
        const { error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
          },
        });

        if (authError) {
          return {
            error: mapRegisterError(authError),
          };
        }

        return {
          data: undefined,
        };
      },
    }),
  }),
});

export const { useRegisterMutation } = authApi;
