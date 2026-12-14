'use client';

import { useState } from 'react';
import { ChevronRight, HandHeart } from 'lucide-react';
import { container } from '@/infrastructure/container';
import { DEFAULT_DONATION, DONATION_PRESETS, isValidDonationAmount, resolveDonationAmount } from '@/domain/entities/donation';
import { formatCurrency } from '@/shared/lib/format-currency';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { ParticipantFields } from '@/presentation/components/ui/ParticipantFields';
import { useCheckout } from '@/presentation/hooks/use-checkout';
import { useParticipantForm } from '@/presentation/hooks/use-participant-form';
import { TrustCard } from './TrustCard';

export function FundraisingView() {
  const [preset, setPreset] = useState<number>(DEFAULT_DONATION);
  const [custom, setCustom] = useState('');
  const form = useParticipantForm();
  const checkout = useCheckout();

  const amount = resolveDonationAmount(preset, custom);
  const amountIsValid = isValidDonationAmount(amount);

  return (
    <>
      <PageHeading
        eyebrow="SUA AJUDA É IMPORTANTE"
        title="Vaquinha solidária"
        description="Toda contribuição é bem-vinda. Escolha um valor e apoie o trabalho da instituição."
      />
      <div className="fundraising-layout">
        <section className="fundraising-card">
          <div className="fundraising-banner">
            <HandHeart size={44} />
            <div>
              <b>Uma atitude faz a diferença</b>
              <span>Contribua com a Casa São Domingos Sávio</span>
            </div>
          </div>
          <h2>Escolha o valor da sua contribuição</h2>
          <p className="muted">Selecione uma das opções ou informe outro valor.</p>

          <div className="amount-grid">
            {DONATION_PRESETS.map((value) => (
              <button
                key={value}
                className={preset === value && !custom ? 'amount-choice active' : 'amount-choice'}
                onClick={() => { setPreset(value); setCustom(''); }}
              >
                {formatCurrency(value)}
              </button>
            ))}
          </div>

          <label className="form-label">
            Outro valor (R$)
            <input type="number" min="1" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Digite um valor" />
          </label>

          <ParticipantFields name={form.name} email={form.email} onNameChange={form.setName} onEmailChange={form.setEmail} />

          <div className="donation-total">
            <span>Valor da contribuição</span>
            <b>{formatCurrency(Number.isFinite(amount) ? amount : 0)}</b>
          </div>

          <button
            className="btn btn-primary full"
            disabled={!amountIsValid || !form.isValid}
            onClick={() => checkout(() => container.submitDonation.execute({ amount, participant: form.participant }))}
          >
            Continuar para pagamento <ChevronRight size={16} />
          </button>
        </section>

        <TrustCard />
      </div>
    </>
  );
}
