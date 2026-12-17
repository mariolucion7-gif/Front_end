'use client';

import { useMemo } from 'react';
import { api } from '@/application/services/api';
import type { PaginationParams } from '@/application/services/api.types';
import { mapBackendRifaToDomain } from '@/infrastructure/repositories/api-raffle.repository';

export function useRaffles(params?: PaginationParams) {
  const { data, error, isLoading, isValidating, mutate } =
    api.rifas.useLista(params);

  const raffles = useMemo(() => {
    if (!data) return [];
    const list = Array.isArray(data) ? data : data.data;
    return list.map(mapBackendRifaToDomain);
  }, [data]);

  return {
    raffles,
    error,
    isLoading,
    isValidating,
    mutate,
  };
}

export function useRaffle(id?: string | number) {
  const numericId = id !== undefined ? Number(id) : undefined;
  const { data, error, isLoading, isValidating, mutate } =
    api.rifas.useDetalhe(numericId);

  const raffle = useMemo(
    () => (data ? mapBackendRifaToDomain(data) : undefined),
    [data]
  );

  return {
    raffle,
    error,
    isLoading,
    isValidating,
    mutate,
  };
}