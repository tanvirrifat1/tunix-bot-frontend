import { baseApi } from '@/redux/api/baseApi';
import type { ApiProduct, ApiResponse } from '@/lib/types';

interface GetAllProductsArgs {
  page?: number;
  limit?: number;
}

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllProducts: builder.query<ApiResponse<ApiProduct[]>, GetAllProductsArgs | void>({
      query: (params) => ({ url: '/product/get-all', params: params ?? undefined }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map((p) => ({ type: 'Product' as const, id: p._id })),
              { type: 'Product', id: 'LIST' },
            ]
          : [{ type: 'Product', id: 'LIST' }],
    }),
    getProductDetails: builder.query<ApiResponse<ApiProduct>, string>({
      query: (id) => `/product/get-details/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),
  }),
});

export const { useGetAllProductsQuery, useGetProductDetailsQuery } = productApi;
