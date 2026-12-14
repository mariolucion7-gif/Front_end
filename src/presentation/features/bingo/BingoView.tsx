import Link from 'next/link';
import { CalendarDays, ChevronRight, Grid3X3, HandHeart, Users } from 'lucide-react';
import type { BingoSession } from '@/domain/entities/bingo-session';
import { formatCurrency } from '@/shared/lib/format-currency';
import { PageHeading } from '@/presentation/components/ui/PageHeading';

export function BingoView({ sessions }: { sessions: BingoSession[] }) {
  return (
    <>
      <PageHeading
        eyebrow="DIVERSÃO COM PROPÓSITO"
        title="Bingo beneficente"
        description="Escolha uma sessão de bingo e participe dessa experiência solidária."
      />
      <div className="bingo-intro">
        <div>
          <span className="eyebrow light">BINGO DA SOLIDARIEDADE</span>
          <h2>Uma cartela, muitas possibilidades de ajudar.</h2>
          <p>Participe do bingo beneficente da Casa São Domingos Sávio. Confira os detalhes da sessão e sua cartela.</p>
        </div>
        <Grid3X3 size={64} />
      </div>

      <div className="bingo-session-grid">
        {sessions.map((session) => (
          <article className="session-card" key={session.id}>
            <div className="session-top"><span>SESSÃO BENEFICENTE</span><Grid3X3 size={25} /></div>
            <h3>{session.name}</h3>
            <p>{session.description}</p>
            <div className="session-details">
              <span><CalendarDays /> {session.dateLabel}</span>
              <span><Users /> {session.capacityLabel}</span>
            </div>
            <div className="session-price"><small>Valor da cartela</small><b>{formatCurrency(session.cardPrice)}</b></div>
            <Link href={`/bingo/${session.id}`} className="btn btn-primary full">
              Ver detalhes do bingo <ChevronRight size={16} />
            </Link>
          </article>
        ))}

        <article className="session-info">
          <HandHeart size={34} />
          <h3>Participe e compartilhe</h3>
          <p>Ao participar, você colabora com uma iniciativa que busca fortalecer o trabalho social da instituição.</p>
          <Link href="/vaquinha" className="text-link">Conheça também a vaquinha <ChevronRight size={15} /></Link>
        </article>
      </div>
    </>
  );
}
