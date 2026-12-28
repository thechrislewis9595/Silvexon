import { baseApi } from './baseApi';

export const paymentApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    initiatePayment: builder.mutation({
      query: (data: { orderId: number; amount: number; gateway: string }) => ({
        url: '/payments/initiate',
        method: 'POST',
        body: data,
      }),
    }),

    verifyPayment: builder.mutation({
      query: (data: {
        orderId: number;
        gateway: string;
        gatewayOrderId: string;
        gatewayPaymentId: string;
        signature?: string;
      }) => ({
        url: '/payments/verify',
        method: 'POST',
        body: data,
      }),
    }),

    getPaymentStatus: builder.query({
      query: (orderId: number) => `/payments/status/${orderId}`,
      providesTags: ['Order'],
    }),
  }),
});

export const { useInitiatePaymentMutation, useVerifyPaymentMutation, useGetPaymentStatusQuery } =
  paymentApi;
