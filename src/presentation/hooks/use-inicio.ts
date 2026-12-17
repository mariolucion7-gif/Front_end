'use client';

import type { SWRConfiguration } from 'swr';
import { api, type ApiError } from '@/application/services/api';
import type {
  HealthResponse,
  ResumoDashboard,
} from '@/application/services/api.types';

export function useHealth(
  config?: SWRConfiguration<HealthResponse, ApiError>
) {
  return api.sistema.useHealth(config);
}

export function useResumoDashboard(
  config?: SWRConfiguration<ResumoDashboard, ApiError>
) {
  return api.resumo.useDados(config);
}