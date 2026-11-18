import mapShelfError from '@entities/shelf/mappers/mapShelfError';
import type { AddToShelfArgs } from '@features/add-to-shelf/types';
import { supabase } from '@shared/api/supabase/client';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const shelfApi = supabaseApi.injectEndpoints({
  endpoints: (builder) => ({
    addToShelf: builder.mutation<void, AddToShelfArgs>({
      async queryFn({ currentBook }) {
        const { error: bookError } = await supabase.from('books').upsert(
          {
            id: currentBook.id,
            title: currentBook.title,
            author_id: currentBook.authorId,
            author: currentBook.author,
            description: currentBook.description,
            cover: currentBook.cover,
            subject: currentBook.subject,
          },
          { onConflict: 'id' },
        );

        if (bookError) {
          return {
            error: mapShelfError(bookError),
          };
        }

        const { error } = await supabase.from('shelf-books').insert({ book_id: currentBook.id });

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

export const { useAddToShelfMutation } = shelfApi;
