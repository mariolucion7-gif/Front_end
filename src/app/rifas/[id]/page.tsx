import { container } from '@/infrastructure/container';
import { RaffleDetails } from '@/presentation/features/raffles/RaffleDetails';
import { RaffleNotFound } from '@/presentation/features/raffles/RaffleNotFound';

export async function generateStaticParams() {
  const raffles = await container.listRaffles.execute();
  return raffles.map(({ id }) => ({ id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const raffle = await container.getRaffleById.execute(id);
  return raffle ? <RaffleDetails raffle={raffle} /> : <RaffleNotFound />;
}
