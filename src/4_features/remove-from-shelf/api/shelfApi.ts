import mapShelfError from '@entities/shelf/mappers/mapShelfError';
import type { RemoveFromShelfArgs } from '@features/remove-from-shelf/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const shelfApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    removeFromShelf: builder.mutation<void, RemoveFromShelfArgs>({
      async queryFn({ bookId }) {
        const { error } = await supabase.from('shelf-books').delete().eq('book_id', bookId);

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

export const { useRemoveFromShelfMutation } = shelfApi;
