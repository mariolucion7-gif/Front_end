'use client';

import type { SWRConfiguration } from 'swr';
import { api, type ApiError } from '@/application/services/api';
import type {
  PaginatedResponse,
  PaginationParams,
  Pedido,
} from '@/application/services/api.types';

export function usePedidos(
  params?: PaginationParams & { usuarioId?: number },
  config?: SWRConfiguration<Pedido[] | PaginatedResponse<Pedido>, ApiError>
) {
  return api.pedidos.useLista(params, config);
}

export function usePedido(
  id?: number,
  config?: SWRConfiguration<Pedido, ApiError>
) {
  return api.pedidos.useDetalhe(id, config);
}

/**
 * Polling automático para acompanhar a confirmação do webhook Asaas Pix.
 */
export function useAcompanharPix(pedidoId?: number, intervalMs = 3000) {
  return api.pedidos.useAcompanharPix(pedidoId, intervalMs);
}

export function useCriarPedido() {
  return api.pedidos.useCriar();
}

export function useEncerrarPedido() {
  return api.pedidos.useEncerrar();
}