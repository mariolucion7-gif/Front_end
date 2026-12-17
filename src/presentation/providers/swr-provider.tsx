'use client';

import { ReactNode } from 'react';
import { SWRConfig } from 'swr';
import { globalSwrConfig } from '@/shared/lib/swr-config';

interface SwrProviderProps {
  children: ReactNode;
}

export function SwrProvider({ children }: SwrProviderProps) {
  return <SWRConfig value={globalSwrConfig}>{children}</SWRConfig>;
}