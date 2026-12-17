import { mutate } from 'swr';
import { api } from '@/application/services/api';
import type { Rifa as BackendRifa } from '@/application/services/api.types';

export interface RaffleDTO {
  id: string;
  title: string;
  image: string;
  description: string;
  prize: string;
  prizeDetails: string;
  price: number;
  total: number;
  closesAt: string;
  drawInfo?: string;
  organizerContact?: string;
  status: string;
}

export type CreateRaffleInput = Omit<RaffleDTO, 'id' | 'status'>;

/**
 * Converte o modelo retornado pelo back-end (Prisma) para o modelo do front-end.
 */
export function mapBackendRifaToDomain(raw: BackendRifa): RaffleDTO {
  return {
    id: String(raw.id),
    title: raw.titulo,
    image: '',
    description: raw.descricao ?? '',
    prize: raw.premio,
    prizeDetails: raw.descricao ?? '',
    price: Number(raw.valorNumero),
    total: raw.quantidadeNumeros,
    closesAt: raw.dataSorteio,
    status: raw.status,
  };
}

export class ApiRaffleRepository {
  async findAll(): Promise<RaffleDTO[]> {
    const response = await api.rifas.listar();
    const list = Array.isArray(response) ? response : response.data;
    return list.map(mapBackendRifaToDomain);
  }

  async findById(id: string): Promise<RaffleDTO | null> {
    const raw = await api.rifas.obterPorId(Number(id));
    return raw ? mapBackendRifaToDomain(raw) : null;
  }

  async create(input: CreateRaffleInput): Promise<RaffleDTO> {
    const descriptionParts = [
      input.description,
      input.prizeDetails ? `Detalhes do prêmio: ${input.prizeDetails}` : '',
      input.drawInfo ? `Sorteio: ${input.drawInfo}` : '',
      input.organizerContact ? `Contato: ${input.organizerContact}` : '',
    ].filter(Boolean);

    const created = await api.rifas.criar({
      titulo: input.title,
      descricao: descriptionParts.join('\n\n'),
      premio: input.prize,
      valorNumero: input.price,
      quantidadeNumeros: input.total,
      dataSorteio: new Date(input.closesAt).toISOString(),
      status: 'ATIVA',
    });

    // Revalida o cache SWR automaticamente antes do redirect para '/rifas'
    await mutate(
      (key) => typeof key === 'string' && key.startsWith('/rifas'),
      undefined,
      { revalidate: true }
    );

    return mapBackendRifaToDomain(created);
  }
}