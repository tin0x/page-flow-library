import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { AppError } from '@shared/api/supabase/createAppError';

const supabaseApi = createApi({
  reducerPath: 'supabaseApi',
  baseQuery: fakeBaseQuery<AppError>(),
  endpoints: () => ({}),
  tagTypes: ['Shelf'],
});

export default supabaseApi;
