import mapBookShelf from '@entities/shelf/mappers/mapBookShelf';
import mapShelfError from '@entities/shelf/mappers/mapShelfError';
import type { BookShelf } from '@entities/shelf/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const shelfApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBookShelf: builder.query<BookShelf[], void>({
      async queryFn() {
        const { data, error } = await supabase.from('shelf-books').select(`
					status,
					is_favorite,
					created_at,
					books!book_id(*)
					`);

        if (error) {
          return {
            error: mapShelfError(error),
          };
        }

        return {
          data: data.map(mapBookShelf),
        };
      },
      providesTags: [{ type: 'Shelf', id: 'LIST' }],
    }),
  }),
});

export const { useGetBookShelfQuery } = shelfApi;
