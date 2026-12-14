import { container } from '@/infrastructure/container';
import { BingoView } from '@/presentation/features/bingo/BingoView';

export default async function Page() {
  const sessions = await container.listBingoSessions.execute();
  return <BingoView sessions={sessions} />;
}
