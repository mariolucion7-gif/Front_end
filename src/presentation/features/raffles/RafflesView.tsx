import { ShieldCheck } from 'lucide-react';
import type { Raffle } from '@/domain/entities/raffle';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { RaffleCard } from './RaffleCard';

export function RafflesView({ raffles }: { raffles: Raffle[] }) {
  return (
    <>
      <PageHeading
        eyebrow="PARTICIPE E CONCORRA"
        title="Rifas beneficentes"
        description="Escolha uma das rifas disponíveis e participe dessa ação solidária."
      />
      <div className="notice-line">
        <ShieldCheck size={18} />
        <span>Ao participar, você apoia as iniciativas da Casa São Domingos Sávio.</span>
      </div>
      <div className="raffle-grid">
        {raffles.map((raffle) => (
          <RaffleCard key={raffle.id} raffle={raffle} />
        ))}
      </div>
    </>
  );
}
