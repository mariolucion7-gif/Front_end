import { container } from '@/infrastructure/container';
import { RafflesView } from '@/presentation/features/raffles/RafflesView';

export default async function Page() {
  const raffles = await container.listRaffles.execute();
  return <RafflesView raffles={raffles} />;
}
