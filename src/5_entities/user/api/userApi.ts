import mapProfileError from '@entities/user/mappers/mapUserError';
import mapUserPreview from '@entities/user/mappers/mapUserPreview';
import type { UserPreview } from '@entities/user/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const userApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserPreview: builder.query<UserPreview, void>({
      async queryFn() {
        const { data, error } = await supabase.from('users').select('full_name, avatar_url').single();

        if (error) {
          return {
            error: mapProfileError(error),
          };
        }

        return {
          data: mapUserPreview(data),
        };
      },
    }),
  }),
});

export const { useGetUserPreviewQuery } = userApi;
