import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const openLibraryApi = createApi({
  reducerPath: 'openLibraryApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://openlibrary.org/' }),
  endpoints: () => ({}),
});

export default openLibraryApi;
