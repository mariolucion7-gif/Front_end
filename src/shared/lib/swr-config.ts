import { ApiError, swrFetcher } from '@/application/services/api';
import { SWRConfiguration } from 'swr';

export const globalSwrConfig: SWRConfiguration = {
  fetcher: swrFetcher,
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  dedupingInterval: 5000,
  shouldRetryOnError: (error: unknown) => {
    if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
      return false;
    }
    return true;
  },
};