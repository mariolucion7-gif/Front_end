'use client';

import type { SWRConfiguration } from 'swr';
import { api, type ApiError } from '@/application/services/api';
import type {
  Doacao,
  PaginatedResponse,
  PaginationParams,
  Vaquinha,
} from '@/application/services/api.types';

export function useVaquinhas(
  params?: PaginationParams,
  config?: SWRConfiguration<Vaquinha[] | PaginatedResponse<Vaquinha>, ApiError>
) {
  return api.vaquinhas.useLista(params, config);
}

export function useVaquinha(
  id?: number,
  config?: SWRConfiguration<Vaquinha, ApiError>
) {
  return api.vaquinhas.useDetalhe(id, config);
}

export function useDoacoesVaquinha(
  vaquinhaId?: number,
  config?: SWRConfiguration<Doacao[], ApiError>
) {
  return api.vaquinhas.useDoacoes(vaquinhaId, config);
}

export function useCriarVaquinha() {
  return api.vaquinhas.useCriar();
}