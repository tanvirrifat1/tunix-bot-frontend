import { baseApi } from '@/redux/api/baseApi';
import type { ApiOrder, ApiResponse, CreateOrderRequest } from '@/lib/types';

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation<ApiResponse<ApiOrder>, CreateOrderRequest>({
      query: (body) => ({ url: '/order/create', method: 'POST', body }),
      // Stock counts change after an order, so refetch product data.
      invalidatesTags: ['Order', { type: 'Product', id: 'LIST' }],
    }),
  }),
});

export const { useCreateOrderMutation } = orderApi;
