import mapShelfError from '@entities/shelf/mappers/mapShelfError';
import type { AddToShelfArgs } from '@features/add-to-shelf/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const shelfApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    addToShelf: builder.mutation<void, AddToShelfArgs>({
      async queryFn({ bookId }) {
        const { error } = await supabase.from('shelf-books').insert({ book_id: bookId });

        if (error) {
          return {
            error: mapShelfError(error),
          };
        }

        return {
          data: undefined,
        };
      },
      invalidatesTags:  [{ type: 'Shelf', id: 'LIST' }],
    }),
  }),
});

export const { useAddToShelfMutation } = shelfApi;
