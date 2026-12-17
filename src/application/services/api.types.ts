import type { KeyedMutator } from 'swr';
import type { ApiError } from './api';

// ============================================================================
// TIPOS BASE E PAGINAÇÃO
// ============================================================================

export type DecimalValue = number | string;

export interface PaginationParams {
  page?: number;
  limit?: number;
  status?: string;
  busca?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface QueryState<T> {
  data: T | undefined;
  error: ApiError | undefined;
  isLoading: boolean;
  isValidating: boolean;
  mutate: KeyedMutator<T>;
}

export interface RequestConfig extends RequestInit {
  auth?: boolean;
  params?: Record<string, string | number | boolean | undefined | null>;
}

// ============================================================================
// SISTEMA E RESUMO
// ============================================================================

export interface HealthResponse {
  status: string;
  timestamp?: string;
  uptime?: number;
}

export interface ResumoDashboard {
  totalArrecadado?: DecimalValue;
  totalPedidos?: number;
  totalClientes?: number;
  bingosAtivos?: number;
  rifasAtivas?: number;
  vaquinhasAtivas?: number;
  [key: string]: unknown;
}

// ============================================================================
// CLIENTE
// ============================================================================

export interface Cliente {
  id: number;
  nome: string;
  telefone?: string | null;
  cpf?: string | null;
  email?: string | null;
  dataCriacao: string;
}

export interface CriarClienteDTO {
  nome: string;
  telefone?: string;
  cpf?: string;
  email?: string;
}

export type AtualizarClienteDTO = Partial<CriarClienteDTO>;

// ============================================================================
// BINGO & CARTELA
// ============================================================================

export interface CartelaBingo {
  id: number;
  bingoId: number;
  usuarioId?: number | null;
  numeros: number[];
  status: string;
  criadoEm: string;
}

export interface Bingo {
  id: number;
  titulo: string;
  descricao?: string | null;
  valorCartela: DecimalValue;
  premio: string;
  dataEvento: string;
  linkTransmissao?: string | null;
  numerosSorteados: number[];
  ganhadorUsuarioId?: number | null;
  status: string;
  criadoEm: string;
  atualizadoEm: string;
  cartelas?: CartelaBingo[];
}

export interface CriarBingoDTO {
  titulo: string;
  descricao?: string;
  valorCartela: number;
  premio: string;
  dataEvento: string;
  linkTransmissao?: string;
  quantidadeCartelas?: number;
  status?: string;
}

export type AtualizarBingoDTO = Partial<CriarBingoDTO>;

// ============================================================================
// RIFA & NÚMERO
// ============================================================================

export interface NumeroRifa {
  id: number;
  rifaId: number;
  usuarioId?: number | null;
  numero: number;
  status: string;
  reservadoAte?: string | null;
  criadoEm: string;
}

export interface Rifa {
  id: number;
  titulo: string;
  descricao?: string | null;
  premio: string;
  valorNumero: DecimalValue;
  quantidadeNumeros: number;
  dataSorteio: string;
  numeroSorteado?: number | null;
  ganhadorUsuarioId?: number | null;
  status: string;
  criadoEm: string;
  atualizadoEm: string;
  numeros?: NumeroRifa[];
}

export interface CriarRifaDTO {
  titulo: string;
  descricao?: string;
  premio: string;
  valorNumero: number;
  quantidadeNumeros: number;
  dataSorteio: string;
  status?: string;
}

export type AtualizarRifaDTO = Partial<CriarRifaDTO>;

// ============================================================================
// VAQUINHA & DOAÇÃO
// ============================================================================

export interface Doacao {
  id: number;
  vaquinhaId: number;
  usuarioId?: number | null;
  nomeDoadorExibicao?: string | null;
  valor: DecimalValue;
  anonima: boolean;
  statusPagamento: string;
  dataDoacao: string;
}

export interface Vaquinha {
  id: number;
  titulo: string;
  descricao?: string | null;
  metaValor: DecimalValue;
  valorArrecadado: DecimalValue;
  dataInicio: string;
  dataFim?: string | null;
  status: string;
  criadoEm: string;
  atualizadoEm: string;
  doacoes?: Doacao[];
}

export interface CriarVaquinhaDTO {
  titulo: string;
  descricao?: string;
  metaValor: number;
  dataInicio: string;
  dataFim?: string;
  status?: string;
}

export type AtualizarVaquinhaDTO = Partial<CriarVaquinhaDTO>;

// ============================================================================
// PEDIDO, ITEM & PAGAMENTO (ASAAS PIX)
// ============================================================================

export type TipoItemPedido = 'BINGO' | 'RIFA' | 'VAQUINHA' | string;

export interface ItemPedido {
  id: number;
  pedidoId: number;
  tipo: TipoItemPedido;
  referenciaId: number;
  quantidade: number;
  valorUnitario: DecimalValue;
  numerosSelecionados: number[];
}

export interface Pagamento {
  id: number;
  pedidoId: number;
  valor: DecimalValue;
  metodo: string;
  codigoPix?: string | null;
  transacaoId?: string | null;
  status: string;
  expiraEm?: string | null;
  dataPagamento?: string | null;
  criadoEm: string;
}

export interface Pedido {
  id: number;
  usuarioId: number;
  valorTotal: DecimalValue;
  status: string;
  criadoEm: string;
  atualizadoEm: string;
  itens?: ItemPedido[];
  pagamentos?: Pagamento[];
}

export interface CriarItemPedidoDTO {
  tipo: TipoItemPedido;
  referenciaId: number;
  quantidade: number;
  valorUnitario?: number;
  numerosSelecionados?: number[];
  nomeDoadorExibicao?: string;
  anonima?: boolean;
}

export interface CriarPedidoDTO {
  usuarioId?: number;
  cliente?: CriarClienteDTO;
  itens: CriarItemPedidoDTO[];
  metodoPagamento?: 'PIX' | string;
}