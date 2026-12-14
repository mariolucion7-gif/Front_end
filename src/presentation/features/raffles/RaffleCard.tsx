import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { soldPercentage, type Raffle } from '@/domain/entities/raffle';
import { formatCurrency } from '@/shared/lib/format-currency';
import { ProgressBar } from '@/presentation/components/ui/ProgressBar';

export function RaffleCard({ raffle }: { raffle: Raffle }) {
  return (
    <article className="raffle-card">
      <div className="raffle-photo">
        <img src={raffle.image} alt={raffle.prize} />
        <span>RIFA BENEFICENTE</span>
      </div>
      <div className="raffle-content">
        <span className="card-kicker">PRÊMIO</span>
        <h2>{raffle.prize}</h2>
        <p>{raffle.description}</p>
        <div className="raffle-meta">
          <span>Valor por número</span>
          <b>{formatCurrency(raffle.price)}</b>
        </div>
        <ProgressBar value={soldPercentage(raffle)} />
        <Link href={`/rifas/${raffle.id}`} className="btn btn-primary full">
          Ver detalhes da rifa <ChevronRight size={16} />
        </Link>
      </div>
    </article>
  );
}
