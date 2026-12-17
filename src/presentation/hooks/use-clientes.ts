'use client';

import type { SWRConfiguration } from 'swr';
import { api, type ApiError } from '@/application/services/api';
import type {
  Cliente,
  PaginatedResponse,
  PaginationParams,
} from '@/application/services/api.types';

export function useClientes(
  params?: PaginationParams,
  config?: SWRConfiguration<Cliente[] | PaginatedResponse<Cliente>, ApiError>
) {
  return api.clientes.useLista(params, config);
}

export function useCliente(
  id?: number,
  config?: SWRConfiguration<Cliente, ApiError>
) {
  return api.clientes.useDetalhe(id, config);
}

export function useCriarCliente() {
  return api.clientes.useCriar();
}