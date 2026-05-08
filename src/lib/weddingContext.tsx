import React, { createContext, useContext } from 'react';

export interface WeddingContextValue {
  id: string;
  name: string;
  date: string | null;
  topBarHeight: number;
  bottomReserved: number;
  refreshSignal: number;
  bumpRefresh: () => void;
}

const WeddingContext = createContext<WeddingContextValue | null>(null);

export function WeddingProvider({
  value,
  children,
}: {
  value: WeddingContextValue;
  children: React.ReactNode;
}) {
  return <WeddingContext.Provider value={value}>{children}</WeddingContext.Provider>;
}

export function useWeddingContext(): WeddingContextValue {
  const ctx = useContext(WeddingContext);
  if (!ctx) {
    throw new Error('useWeddingContext must be used inside WeddingProvider');
  }
  return ctx;
}
