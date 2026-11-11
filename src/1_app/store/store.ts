import { configureStore } from '@reduxjs/toolkit';
import openLibraryApi from '@shared/api/open-library/openLibraryApi';
import supabaseApi from '@shared/api/supabase/supabaseApi';

const store = configureStore({
  reducer: {
    [supabaseApi.reducerPath]: supabaseApi.reducer,
    [openLibraryApi.reducerPath]: openLibraryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(supabaseApi.middleware).concat(openLibraryApi.middleware),
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
