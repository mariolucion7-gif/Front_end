import { GetBingoSessionByIdUseCase } from '@/application/use-cases/get-bingo-session-by-id';
import { GetCurrentParticipationUseCase } from '@/application/use-cases/get-current-participation';
import { GetRaffleByIdUseCase } from '@/application/use-cases/get-raffle-by-id';
import { ListBingoSessionsUseCase } from '@/application/use-cases/list-bingo-sessions';
import { ListRafflesUseCase } from '@/application/use-cases/list-raffles';
import { SubmitBingoParticipationUseCase } from '@/application/use-cases/submit-bingo-participation';
import { SubmitDonationUseCase } from '@/application/use-cases/submit-donation';
import { SubmitRaffleParticipationUseCase } from '@/application/use-cases/submit-raffle-participation';
import { InMemoryBingoSessionRepository } from './repositories/in-memory-bingo-session-repository';
import { InMemoryRaffleRepository } from './repositories/in-memory-raffle-repository';
import { SessionStorageParticipationStore } from './repositories/session-storage-participation-store';

// Para ligar a API real, troque a implementação aqui (ex.: HttpRaffleRepository).
const raffleRepository = new InMemoryRaffleRepository();
const bingoSessionRepository = new InMemoryBingoSessionRepository();
const participationStore = new SessionStorageParticipationStore();

export const container = {
  listRaffles: new ListRafflesUseCase(raffleRepository),
  getRaffleById: new GetRaffleByIdUseCase(raffleRepository),
  listBingoSessions: new ListBingoSessionsUseCase(bingoSessionRepository),
  getBingoSessionById: new GetBingoSessionByIdUseCase(bingoSessionRepository),
  submitRaffleParticipation: new SubmitRaffleParticipationUseCase(participationStore),
  submitDonation: new SubmitDonationUseCase(participationStore),
  submitBingoParticipation: new SubmitBingoParticipationUseCase(participationStore),
  getCurrentParticipation: new GetCurrentParticipationUseCase(participationStore),
} as const;
