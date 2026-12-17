'use client';

import type { SWRConfiguration } from 'swr';
import { api, type ApiError } from '@/application/services/api';
import type {
  Bingo,
  CartelaBingo,
  PaginatedResponse,
  PaginationParams,
} from '@/application/services/api.types';

export function useBingos(
  params?: PaginationParams,
  config?: SWRConfiguration<Bingo[] | PaginatedResponse<Bingo>, ApiError>
) {
  return api.bingos.useLista(params, config);
}

export function useBingo(
  id?: number,
  config?: SWRConfiguration<Bingo, ApiError>
) {
  return api.bingos.useDetalhe(id, config);
}

export function useCartelasBingo(
  bingoId?: number,
  config?: SWRConfiguration<CartelaBingo[], ApiError>
) {
  return api.bingos.useCartelas(bingoId, config);
}

export function useCriarBingo() {
  return api.bingos.useCriar();
}

export function useSortearNumeroBingo(bingoId: number) {
  return api.bingos.useSortearNumero(bingoId);
}