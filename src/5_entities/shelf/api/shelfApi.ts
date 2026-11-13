import mapBookShelf from '@entities/shelf/mappers/mapBookShelf';
import mapShelfError from '@entities/shelf/mappers/mapShelfError';
import type { BookShelf, BookShelfDTO, GetBookShelfByIdsArgs } from '@entities/shelf/types';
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
					books(*)
					`);

        if (error) {
          return {
            error: mapShelfError(error),
          };
        }

        const typedData = (data ?? []) as unknown as BookShelfDTO[];

        return {
          data: typedData.map(mapBookShelf),
        };
      },
      providesTags: [{ type: 'Shelf', id: 'LIST' }],
    }),
    getBookShelfByIds: builder.query<BookShelf[], GetBookShelfByIdsArgs>({
      async queryFn({ bookIds }) {
        const { data, error } = await supabase.from('shelf-books').select('*, books(*)').in('book_id', bookIds);

        if (error) {
          return {
            error: mapShelfError(error),
          };
        }

        const bookList = (data ?? []) as unknown as BookShelfDTO[];

        return {
          data: bookList.map(mapBookShelf),
        };
      },
      providesTags: [{ type: 'Shelf', id: 'LIST' }],
    }),
  }),
});

export const { useGetBookShelfQuery, useGetBookShelfByIdsQuery } = shelfApi;
