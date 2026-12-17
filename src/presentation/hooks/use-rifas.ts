'use client';

import type { SWRConfiguration } from 'swr';
import { api, type ApiError } from '@/application/services/api';
import type {
  NumeroRifa,
  PaginatedResponse,
  PaginationParams,
  Rifa,
} from '@/application/services/api.types';

export function useRifas(
  params?: PaginationParams,
  config?: SWRConfiguration<Rifa[] | PaginatedResponse<Rifa>, ApiError>
) {
  return api.rifas.useLista(params, config);
}

export function useRifa(
  id?: number,
  config?: SWRConfiguration<Rifa, ApiError>
) {
  return api.rifas.useDetalhe(id, config);
}

export function useNumerosRifa(
  rifaId?: number,
  config?: SWRConfiguration<NumeroRifa[], ApiError>
) {
  return api.rifas.useNumeros(rifaId, config);
}

export function useCriarRifa() {
  return api.rifas.useCriar();
}

export function useSortearRifa(rifaId: number) {
  return api.rifas.useSortear(rifaId);
}