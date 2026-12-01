import { baseApi } from '@/redux/api/baseApi';
import type { ApiFeature, ApiResponse } from '@/lib/types';

interface GetAllFeaturesArgs {
  page?: number;
  limit?: number;
}

export const featureApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllFeatures: builder.query<ApiResponse<ApiFeature[]>, GetAllFeaturesArgs | void>({
      query: (params) => ({ url: '/features/get-all', params: params ?? undefined }),
      providesTags: [{ type: 'Feature', id: 'LIST' }],
    }),
  }),
});

export const { useGetAllFeaturesQuery } = featureApi;
