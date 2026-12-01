import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '@/redux/store';
import { API_BASE_URL } from '@/lib/config';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  // Add a tag here for every resource you want cache invalidation for.
  tagTypes: ['Order', 'Product', 'Feature'],
  // Feature APIs add their endpoints via baseApi.injectEndpoints().
  endpoints: () => ({}),
});
