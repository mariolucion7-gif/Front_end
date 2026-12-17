'use client';

import useSWR, { SWRConfiguration, mutate as globalMutate } from 'swr';
import { useState, useCallback } from 'react';
import type {
  AtualizarBingoDTO,
  AtualizarClienteDTO,
  AtualizarRifaDTO,
  AtualizarVaquinhaDTO,
  Bingo,
  CartelaBingo,
  Cliente,
  CriarBingoDTO,
  CriarClienteDTO,
  CriarPedidoDTO,
  CriarRifaDTO,
  CriarVaquinhaDTO,
  Doacao,
  HealthResponse,
  NumeroRifa,
  PaginatedResponse,
  PaginationParams,
  Pedido,
  QueryState,
  RequestConfig,
  ResumoDashboard,
  Rifa,
  Vaquinha,
} from './api.types';

export type * from './api.types';


const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1'
).replace(/\/$/, '');

const ADMIN_TOKEN_STORAGE_KEY = 'jb_admin_token';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const authStorage = {
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY);
  },
  setToken(token: string): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
  },
  clearToken(): void {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
  },
};

// ============================================================================
// 2. CLIENTE HTTP ÚNICO E FETCHER SWR (DRY)
// ============================================================================

function buildUrl(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined | null>
): string {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = new URL(`${API_BASE_URL}${path}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

async function httpClient<T>(
  endpoint: string,
  config: RequestConfig = {}
): Promise<T> {
  const { auth = false, params, headers, ...init } = config;
  const url = buildUrl(endpoint, params);

  const requestHeaders = new Headers(headers);
  if (!requestHeaders.has('Content-Type') && init.body !== undefined) {
    requestHeaders.set('Content-Type', 'application/json');
  }

  if (auth) {
    const token = authStorage.getToken();
    if (token) {
      requestHeaders.set('Authorization', `Bearer ${token}`);
    }
  }

  const response = await fetch(url, {
    ...init,
    headers: requestHeaders,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new ApiError(
      response.status,
      errorBody?.message ??
        errorBody?.error ??
        `Erro na requisição (${response.status})`,
      errorBody
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const swrFetcher = <T>(endpoint: string): Promise<T> =>
  httpClient<T>(endpoint, { method: 'GET' });

export const swrAuthFetcher = <T>(endpoint: string): Promise<T> =>
  httpClient<T>(endpoint, { method: 'GET', auth: true });

// ============================================================================
// 3. FÁBRICAS GENÉRICAS DE HOOKS SWR (DRY / OCP)
// ============================================================================

function buildKeyWithParams(
  endpoint: string | null,
  params?: Record<string, string | number | boolean | undefined | null>
): string | null {
  if (!endpoint) return null;
  if (!params) return endpoint;

  const search = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      search.set(k, String(v));
    }
  });

  const qs = search.toString();
  return qs ? `${endpoint}?${qs}` : endpoint;
}

function useApiQuery<T>(
  key: string | null,
  options?: {
    auth?: boolean;
    swr?: SWRConfiguration<T, ApiError>;
  }
): QueryState<T> {
  const fetcher = options?.auth ? swrAuthFetcher<T> : swrFetcher<T>;
  const { data, error, isLoading, isValidating, mutate } = useSWR<T, ApiError>(
    key,
    fetcher,
    options?.swr
  );

  return { data, error, isLoading, isValidating, mutate };
}

function useApiMutation<TInput, TOutput>(
  mutationFn: (input: TInput) => Promise<TOutput>,
  invalidatePrefixes: string[] = []
) {
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const trigger = useCallback(
    async (input: TInput): Promise<TOutput> => {
      setIsMutating(true);
      setError(null);
      try {
        const result = await mutationFn(input);
        if (invalidatePrefixes.length > 0) {
          await globalMutate(
            (key) =>
              typeof key === 'string' &&
              invalidatePrefixes.some((prefix) => key.startsWith(prefix)),
            undefined,
            { revalidate: true }
          );
        }
        return result;
      } catch (err) {
        const apiErr =
          err instanceof ApiError
            ? err
            : new ApiError(500, 'Erro inesperado na operação', err);
        setError(apiErr);
        throw apiErr;
      } finally {
        setIsMutating(false);
      }
    },
    [mutationFn, invalidatePrefixes]
  );

  return { trigger, isMutating, error };
}

// ============================================================================
// 4. FACHADA ÚNICA DA API POR DOMÍNIO (FACADE + SRP)
// ============================================================================

export const api = {
  // --- Sistema & Resumo ---
  sistema: {
    health: () => httpClient<HealthResponse>('/health', { method: 'GET' }),
    useHealth: (swr?: SWRConfiguration<HealthResponse, ApiError>) =>
      useApiQuery<HealthResponse>('/health', { swr }),
  },

  resumo: {
    obter: () =>
      httpClient<ResumoDashboard>('/resumo', { method: 'GET', auth: true }),
    useDados: (swr?: SWRConfiguration<ResumoDashboard, ApiError>) =>
      useApiQuery<ResumoDashboard>('/resumo', { auth: true, swr }),
  },

  // --- Clientes ---
  clientes: {
    listar: (params?: PaginationParams) =>
      httpClient<Cliente[] | PaginatedResponse<Cliente>>('/clientes', {
        method: 'GET',
        auth: true,
        params: params as Record<string, string | number>,
      }),
    obterPorId: (id: number) =>
      httpClient<Cliente>(`/clientes/${id}`, { method: 'GET', auth: true }),
    criar: (payload: CriarClienteDTO) =>
      httpClient<Cliente>('/clientes', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
    atualizar: (id: number, payload: AtualizarClienteDTO) =>
      httpClient<Cliente>(`/clientes/${id}`, {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify(payload),
      }),

    useLista: (
      params?: PaginationParams,
      swr?: SWRConfiguration<Cliente[] | PaginatedResponse<Cliente>, ApiError>
    ) =>
      useApiQuery<Cliente[] | PaginatedResponse<Cliente>>(
        buildKeyWithParams('/clientes', params as Record<string, string | number>),
        { auth: true, swr }
      ),
    useDetalhe: (id?: number, swr?: SWRConfiguration<Cliente, ApiError>) =>
      useApiQuery<Cliente>(id ? `/clientes/${id}` : null, { auth: true, swr }),
    useCriar: () =>
      useApiMutation<CriarClienteDTO, Cliente>(
        (payload) => api.clientes.criar(payload),
        ['/clientes', '/resumo']
      ),
  },

  // --- Bingos ---
  bingos: {
    listar: (params?: PaginationParams) =>
      httpClient<Bingo[] | PaginatedResponse<Bingo>>('/bingos', {
        method: 'GET',
        params: params as Record<string, string | number>,
      }),
    obterPorId: (id: number) =>
      httpClient<Bingo>(`/bingos/${id}`, { method: 'GET' }),
    listarCartelas: (bingoId: number) =>
      httpClient<CartelaBingo[]>(`/bingos/${bingoId}/cartelas`, {
        method: 'GET',
      }),
    criar: (payload: CriarBingoDTO) =>
      httpClient<Bingo>('/bingos', {
        method: 'POST',
        auth: true,
        body: JSON.stringify(payload),
      }),
    atualizar: (id: number, payload: AtualizarBingoDTO) =>
      httpClient<Bingo>(`/bingos/${id}`, {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify(payload),
      }),
    sortearNumero: (id: number, numero?: number) =>
      httpClient<Bingo>(`/bingos/${id}/sortear`, {
        method: 'POST',
        auth: true,
        body: JSON.stringify(numero !== undefined ? { numero } : {}),
      }),

    useLista: (
      params?: PaginationParams,
      swr?: SWRConfiguration<Bingo[] | PaginatedResponse<Bingo>, ApiError>
    ) =>
      useApiQuery<Bingo[] | PaginatedResponse<Bingo>>(
        buildKeyWithParams('/bingos', params as Record<string, string | number>),
        { swr }
      ),
    useDetalhe: (id?: number, swr?: SWRConfiguration<Bingo, ApiError>) =>
      useApiQuery<Bingo>(id ? `/bingos/${id}` : null, { swr }),
    useCartelas: (
      bingoId?: number,
      swr?: SWRConfiguration<CartelaBingo[], ApiError>
    ) =>
      useApiQuery<CartelaBingo[]>(
        bingoId ? `/bingos/${bingoId}/cartelas` : null,
        { swr }
      ),
    useCriar: () =>
      useApiMutation<CriarBingoDTO, Bingo>(
        (payload) => api.bingos.criar(payload),
        ['/bingos', '/resumo']
      ),
    useSortearNumero: (bingoId: number) =>
      useApiMutation<number | undefined, Bingo>(
        (numero) => api.bingos.sortearNumero(bingoId, numero),
        [`/bingos/${bingoId}`, '/bingos', '/resumo']
      ),
  },

  // --- Rifas ---
  rifas: {
    listar: (params?: PaginationParams) =>
      httpClient<Rifa[] | PaginatedResponse<Rifa>>('/rifas', {
        method: 'GET',
        params: params as Record<string, string | number>,
      }),
    obterPorId: (id: number) =>
      httpClient<Rifa>(`/rifas/${id}`, { method: 'GET' }),
    listarNumeros: (rifaId: number) =>
      httpClient<NumeroRifa[]>(`/rifas/${rifaId}/numeros`, { method: 'GET' }),
    criar: (payload: CriarRifaDTO) =>
      httpClient<Rifa>('/rifas', {
        method: 'POST',
        auth: true,
        body: JSON.stringify(payload),
      }),
    atualizar: (id: number, payload: AtualizarRifaDTO) =>
      httpClient<Rifa>(`/rifas/${id}`, {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify(payload),
      }),
    sortear: (id: number) =>
      httpClient<Rifa>(`/rifas/${id}/sortear`, {
        method: 'POST',
        auth: true,
      }),

    useLista: (
      params?: PaginationParams,
      swr?: SWRConfiguration<Rifa[] | PaginatedResponse<Rifa>, ApiError>
    ) =>
      useApiQuery<Rifa[] | PaginatedResponse<Rifa>>(
        buildKeyWithParams('/rifas', params as Record<string, string | number>),
        { swr }
      ),
    useDetalhe: (id?: number, swr?: SWRConfiguration<Rifa, ApiError>) =>
      useApiQuery<Rifa>(id ? `/rifas/${id}` : null, { swr }),
    useNumeros: (
      rifaId?: number,
      swr?: SWRConfiguration<NumeroRifa[], ApiError>
    ) =>
      useApiQuery<NumeroRifa[]>(rifaId ? `/rifas/${rifaId}/numeros` : null, {
        swr,
      }),
    useCriar: () =>
      useApiMutation<CriarRifaDTO, Rifa>(
        (payload) => api.rifas.criar(payload),
        ['/rifas', '/resumo']
      ),
    useSortear: (rifaId: number) =>
      useApiMutation<void, Rifa>(
        () => api.rifas.sortear(rifaId),
        [`/rifas/${rifaId}`, '/rifas', '/resumo']
      ),
  },

  // --- Vaquinhas & Doações ---
  vaquinhas: {
    listar: (params?: PaginationParams) =>
      httpClient<Vaquinha[] | PaginatedResponse<Vaquinha>>('/vaquinhas', {
        method: 'GET',
        params: params as Record<string, string | number>,
      }),
    obterPorId: (id: number) =>
      httpClient<Vaquinha>(`/vaquinhas/${id}`, { method: 'GET' }),
    listarDoacoes: (vaquinhaId: number) =>
      httpClient<Doacao[]>(`/vaquinhas/${vaquinhaId}/doacoes`, {
        method: 'GET',
      }),
    criar: (payload: CriarVaquinhaDTO) =>
      httpClient<Vaquinha>('/vaquinhas', {
        method: 'POST',
        auth: true,
        body: JSON.stringify(payload),
      }),
    atualizar: (id: number, payload: AtualizarVaquinhaDTO) =>
      httpClient<Vaquinha>(`/vaquinhas/${id}`, {
        method: 'PATCH',
        auth: true,
        body: JSON.stringify(payload),
      }),

    useLista: (
      params?: PaginationParams,
      swr?: SWRConfiguration<Vaquinha[] | PaginatedResponse<Vaquinha>, ApiError>
    ) =>
      useApiQuery<Vaquinha[] | PaginatedResponse<Vaquinha>>(
        buildKeyWithParams(
          '/vaquinhas',
          params as Record<string, string | number>
        ),
        { swr }
      ),
    useDetalhe: (id?: number, swr?: SWRConfiguration<Vaquinha, ApiError>) =>
      useApiQuery<Vaquinha>(id ? `/vaquinhas/${id}` : null, { swr }),
    useDoacoes: (
      vaquinhaId?: number,
      swr?: SWRConfiguration<Doacao[], ApiError>
    ) =>
      useApiQuery<Doacao[]>(
        vaquinhaId ? `/vaquinhas/${vaquinhaId}/doacoes` : null,
        { swr }
      ),
    useCriar: () =>
      useApiMutation<CriarVaquinhaDTO, Vaquinha>(
        (payload) => api.vaquinhas.criar(payload),
        ['/vaquinhas', '/resumo']
      ),
  },

  // --- Pedidos & Pagamento Asaas Pix ---
  pedidos: {
    listar: (params?: PaginationParams & { usuarioId?: number }) =>
      httpClient<Pedido[] | PaginatedResponse<Pedido>>('/pedidos', {
        method: 'GET',
        auth: true,
        params: params as Record<string, string | number>,
      }),
    obterPorId: (id: number) =>
      httpClient<Pedido>(`/pedidos/${id}`, { method: 'GET' }),
    criar: (payload: CriarPedidoDTO) =>
      httpClient<Pedido>('/pedidos', {
        method: 'POST',
        body: JSON.stringify({ metodoPagamento: 'PIX', ...payload }),
      }),
    encerrar: (id: number) =>
      httpClient<Pedido>(`/pedidos/${id}/encerrar`, {
        method: 'POST',
        auth: true,
      }),

    useLista: (
      params?: PaginationParams & { usuarioId?: number },
      swr?: SWRConfiguration<Pedido[] | PaginatedResponse<Pedido>, ApiError>
    ) =>
      useApiQuery<Pedido[] | PaginatedResponse<Pedido>>(
        buildKeyWithParams('/pedidos', params as Record<string, string | number>),
        { auth: true, swr }
      ),
    useDetalhe: (id?: number, swr?: SWRConfiguration<Pedido, ApiError>) =>
      useApiQuery<Pedido>(id ? `/pedidos/${id}` : null, { swr }),
    useAcompanharPix: (id?: number, intervalMs = 3000) =>
      useApiQuery<Pedido>(id ? `/pedidos/${id}` : null, {
        swr: {
          refreshInterval: (latestData) => {
            if (!latestData) return intervalMs;
            const statusFinalizados = ['PAGO', 'CONCLUIDO', 'CANCELADO', 'EXPIRADO'];
            return statusFinalizados.includes(latestData.status.toUpperCase())
              ? 0
              : intervalMs;
          },
        },
      }),
    useCriar: () =>
      useApiMutation<CriarPedidoDTO, Pedido>(
        (payload) => api.pedidos.criar(payload),
        ['/pedidos', '/bingos', '/rifas', '/vaquinhas', '/resumo']
      ),
    useEncerrar: () =>
      useApiMutation<number, Pedido>(
        (pedidoId) => api.pedidos.encerrar(pedidoId),
        ['/pedidos', '/resumo']
      ),
  },
};