import mapBookByResult from '@entities/book/mapper/mapBookByResult';
import { BookByResultSchema } from '@entities/book/schemas/BookByResultSchema';
import type { SearchBookByResultArgs, SearchBookByResultResponse } from '@entities/book/types';
import openLibraryApi from '@shared/api/open-library/openLibraryApi';

export const bookApi = openLibraryApi.injectEndpoints({
  endpoints: (builder) => ({
    searchBookByResult: builder.query<SearchBookByResultResponse, SearchBookByResultArgs>({
      query: ({ q, page, limit }) => ({
        url: 'search.json',
        params: {
          q,
          page,
          limit,
          fields: 'title,author_name,subject,key,first_publish_year,cover_i,ratings_average',
        },
      }),
      transformResponse: (rawData: unknown) => {
        const { num_found, docs } = BookByResultSchema.parse(rawData);
        const listOfBooks = docs.map(mapBookByResult);

        return { totalCount: num_found, books: listOfBooks };
      },
    }),
  }),
});

export const { useSearchBookByResultQuery } = bookApi;
