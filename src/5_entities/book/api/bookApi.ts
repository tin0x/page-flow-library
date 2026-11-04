import mapAuthorByBook from '@entities/book/mapper/mapAuthorByBook';
import mapBookByResult from '@entities/book/mapper/mapBookByResult';
import mapCurrentBook from '@entities/book/mapper/mapCurrentBook';
import { AuthorByBookSchema } from '@entities/book/schemas/AuthorByBookSchema';
import { BookByResultSchema } from '@entities/book/schemas/BookByResultSchema';
import { CurrentBookSchema } from '@entities/book/schemas/CurrentBookSchema';
import type {
  AuthorByBookResponse,
  CurrentBookResponse,
  GetAuthorByBookArgs,
  GetCurrentBookArgs,
  SearchBookByResultArgs,
  SearchBookByResultResponse,
} from '@entities/book/types';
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
          fields: 'title,author_name,author_key,subject,key,first_publish_year,cover_i,ratings_average',
        },
      }),
      transformResponse: (rawData: unknown) => {
        const { num_found, docs } = BookByResultSchema.parse(rawData);
        const listOfBooks = docs.map(mapBookByResult).filter((book) => book?.authorKey);

        return { totalCount: num_found, books: listOfBooks };
      },
    }),
    getCurrentBook: builder.query<CurrentBookResponse, GetCurrentBookArgs>({
      query: ({ key }) => `${key}.json`,
      transformResponse: (rawData: unknown) => {
        const response = CurrentBookSchema.parse(rawData);
        return mapCurrentBook(response);
      },
    }),
    getAuthorByBook: builder.query<AuthorByBookResponse, GetAuthorByBookArgs>({
      query: ({ key }) => `authors/${key}.json`,
      transformResponse: (rawDate: unknown) => {
        const response = AuthorByBookSchema.parse(rawDate);
        return mapAuthorByBook(response);
      },
    }),
  }),
});

export const { useSearchBookByResultQuery, useGetCurrentBookQuery, useGetAuthorByBookQuery } = bookApi;
