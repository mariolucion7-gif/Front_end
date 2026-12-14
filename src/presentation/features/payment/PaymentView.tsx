'use client';

import { useEffect, useState } from 'react';
import { container } from '@/infrastructure/container';
import type { Participation } from '@/domain/entities/participation';
import { PageHeading } from '@/presentation/components/ui/PageHeading';
import { OrderSummary } from './OrderSummary';
import { PixCard } from './PixCard';

export function PaymentView() {
  // undefined = ainda lendo o sessionStorage (evita divergência de hidratação)
  const [participation, setParticipation] = useState<Participation | null | undefined>(undefined);

  useEffect(() => {
    setParticipation(container.getCurrentParticipation.execute());
  }, []);

  return (
    <>
      <PageHeading
        eyebrow="FINALIZAÇÃO"
        title="Pagamento"
        description="Confira o resumo da sua participação e as orientações para concluir."
      />
      <div className="payment-layout">
        {participation !== undefined && <OrderSummary participation={participation} />}
        <PixCard />
      </div>
    </>
  );
}
