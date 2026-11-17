import mapBookShelf from '@entities/shelf/mappers/mapBookShelf';
import mapShelfError from '@entities/shelf/mappers/mapShelfError';
import type { BookShelf, BookShelfDTO, GetBookShelfArgs, GetBookShelfByIdsArgs } from '@entities/shelf/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const shelfApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBookShelf: builder.query<BookShelf[], GetBookShelfArgs>({
      async queryFn({ status }) {
        let query = supabase.from('shelf-books').select(`
					status,
					created_at,
					books(*)
					`);

        if (status && status !== 'all') {
          query = query.eq('status', status);
        }

        const { data, error } = await query;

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
