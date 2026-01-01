import { PropsWithChildren, createContext, useContext } from 'react';

import { useStrainJournal } from '@/hooks/use-strain-journal';

const JournalContext = createContext<ReturnType<typeof useStrainJournal> | null>(null);

export function JournalProvider({ children }: PropsWithChildren) {
  const value = useStrainJournal();

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>;
}

export function useJournal() {
  const context = useContext(JournalContext);

  if (!context) {
    throw new Error('useJournal must be used within a JournalProvider');
  }

  return context;
}
