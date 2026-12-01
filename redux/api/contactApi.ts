import { baseApi } from '@/redux/api/baseApi';
import type { ApiResponse, CreateContactRequest } from '@/lib/types';

export const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createContact: builder.mutation<ApiResponse<unknown>, CreateContactRequest>({
      query: (body) => ({ url: '/contact-us/create', method: 'POST', body }),
    }),
  }),
});

export const { useCreateContactMutation } = contactApi;
