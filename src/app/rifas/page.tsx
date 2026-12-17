'use client';

import { useRifas } from '@/presentation/hooks';

export default function RifasPage() {
  const { data, isLoading, error } = useRifas();

  if (isLoading) return <p>Carregando rifas...</p>;
  if (error) return <p>Erro: {error.message}</p>;

  const rifas = Array.isArray(data) ? data : data?.data ?? [];

  return (
    <ul>
      {rifas.map((rifa) => (
        <li key={rifa.id}>
          {rifa.titulo} — {rifa.premio}
        </li>
      ))}
    </ul>
  );
}