// Backend base URL, shared by RTK Query (client) and server-side fetches (metadata).
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://zumi-backend.vercel.app/api/v1';
