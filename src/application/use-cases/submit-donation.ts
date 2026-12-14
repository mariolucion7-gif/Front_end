import { ValidationError } from '@/domain/errors';
import { isValidDonationAmount } from '@/domain/entities/donation';
import type { Participation } from '@/domain/entities/participation';
import type { ParticipationWriter } from '@/domain/repositories/participation-store';
import { isValidParticipant, type ParticipantData } from '@/domain/validators/participant';
import { createParticipation } from '../services/participation-factory';

export interface SubmitDonationInput {
  amount: number;
  participant: ParticipantData;
}

export class SubmitDonationUseCase {
  constructor(private readonly writer: ParticipationWriter) {}

  execute({ amount, participant }: SubmitDonationInput): Participation {
    if (!isValidDonationAmount(amount)) throw new ValidationError('Informe um valor válido.');
    if (!isValidParticipant(participant)) throw new ValidationError('Informe nome e e-mail válidos.');

    const participation = createParticipation({
      type: 'donation',
      campaignName: 'Vaquinha solidária',
      participantName: participant.name.trim(),
      email: participant.email.trim(),
      total: amount,
    });
    this.writer.save(participation);
    return participation;
  }
}
