import mapBookByCategory from '@entities/book/mapper/mapBookByCategory';
import mapBookByResult from '@entities/book/mapper/mapBookByResult';
import mapAuthorByBook from '@entities/book/mapper/mapCurrentAuthor';
import mapCurrentBook from '@entities/book/mapper/mapCurrentBook';
import { AuthorByBookSchema } from '@entities/book/schemas/AuthorByBookSchema';
import { BooksByCategorySchema } from '@entities/book/schemas/BookByCategorySchema';
import { BookByResultSchema } from '@entities/book/schemas/BookByResultSchema';
import { CurrentBookSchema } from '@entities/book/schemas/CurrentBookSchema';
import type {
  BookByResultResponse,
  BooksByCategoryResponse,
  CurrentAuthorResponse,
  CurrentBookResponse,
  GetBooksByCategoryArgs,
  GetCurrentAuthor,
  GetCurrentBookArgs,
  SearchBookByResultArgs,
} from '@entities/book/types';
import openLibraryApi from '@shared/api/open-library/openLibraryApi';

export const bookApi = openLibraryApi.injectEndpoints({
  endpoints: (builder) => ({
    searchBookByResult: builder.query<BookByResultResponse, SearchBookByResultArgs>({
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
    getBooksByCategory: builder.query<BooksByCategoryResponse, GetBooksByCategoryArgs>({
      query: ({ category, limit }) => ({
        url: `${category.type}/${category.value}.json`,
        params: {
          limit,
        },
      }),
      transformResponse: (rawData: unknown) => {
        const response = BooksByCategorySchema.parse(rawData);
        return response.works.map(mapBookByCategory);
      },
    }),
    getCurrentBook: builder.query<CurrentBookResponse, GetCurrentBookArgs>({
      query: ({ key }) => `${key}.json`,
      transformResponse: (rawData: unknown) => {
        const response = CurrentBookSchema.parse(rawData);
        return mapCurrentBook(response);
      },
    }),
    getCurrentAuthor: builder.query<CurrentAuthorResponse, GetCurrentAuthor>({
      query: ({ key }) => `authors/${key}.json`,
      transformResponse: (rawData: unknown) => {
        const response = AuthorByBookSchema.parse(rawData);
        return mapAuthorByBook(response);
      },
    }),
  }),
});

export const {
  useSearchBookByResultQuery,
  useGetBooksByCategoryQuery,
  useGetCurrentBookQuery,
  useGetCurrentAuthorQuery,
} = bookApi;
