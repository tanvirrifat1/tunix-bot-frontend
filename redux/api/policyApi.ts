import { baseApi } from '@/redux/api/baseApi';
import type { ApiPolicy, ApiResponse, PolicyType } from '@/lib/types';

export const policyApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPolicy: builder.query<ApiResponse<ApiPolicy>, PolicyType>({
      query: (type) => `/policy/get/${type}`,
    }),
  }),
});

export const { useGetPolicyQuery } = policyApi;
