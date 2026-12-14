'use client';

import Link from 'next/link';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { container } from '@/infrastructure/container';
import { isNumberAvailable, listRaffleNumbers, raffleTotalPrice, type Raffle } from '@/domain/entities/raffle';
import { formatCurrency } from '@/shared/lib/format-currency';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { ParticipantFields } from '@/presentation/components/ui/ParticipantFields';
import { useCheckout } from '@/presentation/hooks/use-checkout';
import { useNumberSelection } from '@/presentation/hooks/use-number-selection';
import { useParticipantForm } from '@/presentation/hooks/use-participant-form';

export function RaffleDetails({ raffle }: { raffle: Raffle }) {
  const { selected, toggle, isSelected } = useNumberSelection();
  const form = useParticipantForm();
  const checkout = useCheckout();

  const numberClass = (n: number) =>
    !isNumberAvailable(raffle, n) ? 'number unavailable' : isSelected(n) ? 'number selected' : 'number';

  return (
    <>
      <Link href="/rifas" className="back-link"><ArrowLeft size={16} /> Voltar para rifas</Link>
      <PageHeading
        eyebrow="DETALHES DA RIFA"
        title={raffle.name}
        description="Confira as informações e escolha seus números para participar."
      />
      <div className="detail-layout">
        <article className="detail-card">
          <img className="detail-prize-image" src={raffle.image} alt={raffle.prize} />
          <div className="detail-body">
            <span className="card-kicker">PRÊMIO DA CAMPANHA</span>
            <h2>{raffle.prize}</h2>
            <p>{raffle.description}</p>
            <div className="detail-facts">
              <span><b>{formatCurrency(raffle.price)}</b><small>Por número</small></span>
              <span><b>{raffle.total}</b><small>Números disponíveis no modelo</small></span>
              <span><b>Beneficente</b><small>Finalidade da ação</small></span>
            </div>
          </div>
        </article>

        <aside className="selection-card">
          <h3>Escolha seus números</h3>
          <p className="muted">Selecione um ou mais números disponíveis.</p>
          <div className="number-grid">
            {listRaffleNumbers(raffle).map((n) => (
              <button
                key={n}
                type="button"
                disabled={!isNumberAvailable(raffle, n)}
                aria-label={isNumberAvailable(raffle, n) ? `Selecionar número ${n}` : `Número ${n} indisponível no exemplo`}
                className={numberClass(n)}
                onClick={() => toggle(n)}
              >
                {String(n).padStart(2, '0')}
              </button>
            ))}
          </div>

          <div className="selection-total">
            <span>{selected.length} número(s) selecionado(s)</span>
            <b>{formatCurrency(raffleTotalPrice(raffle, selected.length))}</b>
          </div>

          <ParticipantFields name={form.name} email={form.email} onNameChange={form.setName} onEmailChange={form.setEmail} />

          <button
            className="btn btn-primary full"
            disabled={selected.length === 0 || !form.isValid}
            onClick={() => checkout(() => container.submitRaffleParticipation.execute({ raffle, numbers: selected, participant: form.participant }))}
          >
            Continuar para pagamento <ChevronRight size={16} />
          </button>
          <small className="demo-note">Demonstração: os números indisponíveis são dados de exemplo. A seleção não reserva números nem confirma participação oficial.</small>
        </aside>
      </div>
    </>
  );
}
