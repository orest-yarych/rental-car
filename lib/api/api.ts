import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://car-rental-api.goit.study',
  timeout: 10000,
});

interface ApiErrorResponse {
  message?: string;
}

export function getErrorMessage(
  error: unknown,
  fallback = 'Something went wrong.'
): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message ?? error.message ?? fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
