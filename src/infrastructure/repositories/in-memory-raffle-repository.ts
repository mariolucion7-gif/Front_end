import type { Raffle } from '@/domain/entities/raffle';
import type { RaffleRepository } from '@/domain/repositories/raffle-repository';

const RAFFLES: readonly Raffle[] = [
  { id: 'arte-cultura', name: 'Rifa Arte e Cultura', prize: 'Violão', description: 'Participe desta ação e concorra a um prêmio especial. Sua colaboração fortalece os projetos da instituição.', price: 10, image: '/images/rifas/premio-arte-cultura.png', sold: 38, total: 100 },
  { id: 'cesta-especial', name: 'Rifa Cesta Especial', prize: 'Cesta de flores e chocolates', description: 'Uma cesta preparada com carinho para tornar a campanha ainda mais especial.', price: 5, image: '/images/rifas/premio-cesta-especial.png', sold: 52, total: 100 },
  { id: 'experiencia-especial', name: 'Rifa Experiência Especial', prize: 'Automóvel', description: 'Apoie a Casa São Domingos Sávio e participe desta oportunidade especial.', price: 20, image: '/images/rifas/premio-experiencia-especial.png', sold: 24, total: 200 },
];

export class InMemoryRaffleRepository implements RaffleRepository {
  async findAll(): Promise<Raffle[]> {
    return [...RAFFLES];
  }

  async findById(id: string): Promise<Raffle | null> {
    return RAFFLES.find((raffle) => raffle.id === id) ?? null;
  }
}
