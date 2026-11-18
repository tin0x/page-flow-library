import mapShelfError from '@entities/shelf/mappers/mapShelfError';
import type { ChangeBookStatusArgs } from '@features/change-book-status/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const shelfApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    changeBookStatus: builder.mutation<void, ChangeBookStatusArgs>({
      async queryFn({ status, bookId }) {
        const { error } = await supabase.from('shelf-books').update({ status }).eq('book_id', bookId);

        if (error) {
          return {
            error: mapShelfError(error),
          };
        }

        return {
          data: undefined,
        };
      },
      invalidatesTags: [{ type: 'Shelf', id: 'LIST' }],
    }),
  }),
});

export const { useChangeBookStatusMutation } = shelfApi;
