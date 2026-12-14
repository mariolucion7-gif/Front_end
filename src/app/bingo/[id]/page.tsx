import { container } from '@/infrastructure/container';
import { BingoDetails } from '@/presentation/features/bingo/BingoDetails';
import { BingoNotFound } from '@/presentation/features/bingo/BingoNotFound';

export async function generateStaticParams() {
  const sessions = await container.listBingoSessions.execute();
  return sessions.map(({ id }) => ({ id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await container.getBingoSessionById.execute(id);
  return session ? <BingoDetails session={session} /> : <BingoNotFound />;
}
