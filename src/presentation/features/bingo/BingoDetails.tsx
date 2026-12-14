'use client';

import Link from 'next/link';
import { ArrowLeft, ChevronRight, Grid3X3 } from 'lucide-react';
import { container } from '@/infrastructure/container';
import { listBoardNumbers, type BingoSession } from '@/domain/entities/bingo-session';
import { formatCurrency } from '@/shared/lib/format-currency';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { ParticipantFields } from '@/presentation/components/ui/ParticipantFields';
import { useCheckout } from '@/presentation/hooks/use-checkout';
import { useNumberSelection } from '@/presentation/hooks/use-number-selection';
import { useParticipantForm } from '@/presentation/hooks/use-participant-form';

export function BingoDetails({ session }: { session: BingoSession }) {
  const { selected, toggle, isSelected } = useNumberSelection();
  const form = useParticipantForm();
  const checkout = useCheckout();

  return (
    <>
      <Link href="/bingo" className="back-link"><ArrowLeft size={16} /> Voltar para bingo</Link>
      <PageHeading
        eyebrow="DETALHES DO BINGO"
        title={session.name}
        description="Confira os detalhes da sessão e selecione sua cartela demonstrativa."
      />
      <div className="bingo-detail-layout">
        <section className="bingo-detail-card">
          <div className="bingo-detail-head">
            <div>
              <span className="card-kicker">SESSÃO BENEFICENTE</span>
              <h2>Cartela do Bingo</h2>
              <p>Selecione os números da cartela para visualizar sua participação.</p>
            </div>
            <div className="bingo-badge"><Grid3X3 size={26} /></div>
          </div>
          <div className="bingo-board">
            {listBoardNumbers(session).map((n) => (
              <button key={n} className={isSelected(n) ? 'bingo-number chosen' : 'bingo-number'} onClick={() => toggle(n)}>
                {n}
              </button>
            ))}
          </div>
          <small className="muted">Toque nos números para marcar ou desmarcar.</small>
        </section>

        <aside className="selection-card">
          <h3>Resumo da participação</h3>
          <div className="bingo-summary-row"><span>Cartela</span><b>{formatCurrency(session.cardPrice)}</b></div>
          <div className="bingo-summary-row"><span>Números marcados</span><b>{selected.length}</b></div>
          <div className="bingo-summary-row"><span>Sessão</span><b>{session.shortName}</b></div>

          <ParticipantFields name={form.name} email={form.email} onNameChange={form.setName} onEmailChange={form.setEmail} />

          <button
            className="btn btn-primary full"
            disabled={!form.isValid}
            onClick={() => checkout(() => container.submitBingoParticipation.execute({ session, numbers: selected, participant: form.participant }))}
          >
            Continuar para pagamento <ChevronRight size={16} />
          </button>
          <small className="demo-note">Datas, disponibilidade e participação oficial dependem de confirmação da instituição.</small>
        </aside>
      </div>
    </>
  );
}
