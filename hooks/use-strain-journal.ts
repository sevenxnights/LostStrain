import { useCallback, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';

export type JournalEntry = {
  id: string;
  strainId: string;
  strainName: string;
  rating: number;
  dosage: string;
  method: string;
  mood: string;
  notes?: string;
  tags: string[];
  effects: string[];
  timestamp: string;
};

type PersistedState = {
  entries: JournalEntry[];
  favorites: string[];
};

const STORAGE_KEY = 'loststrain::journal';

const readStorage = async () => {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    return localStorage.getItem(STORAGE_KEY);
  }
  return null;
};

const writeStorage = async (value: string) => {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, value);
  }
};

export function useStrainJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const stored = await readStorage();
        if (stored) {
          const parsed: PersistedState = JSON.parse(stored);
          setEntries(parsed.entries ?? []);
          setFavorites(parsed.favorites ?? []);
        }
      } catch (error) {
        console.warn('Unable to load journal', error);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const persist = useCallback(
    async (nextEntries: JournalEntry[], nextFavorites: string[]) => {
      setEntries(nextEntries);
      setFavorites(nextFavorites);

      try {
        const payload: PersistedState = { entries: nextEntries, favorites: nextFavorites };
        await writeStorage(JSON.stringify(payload));
      } catch (error) {
        console.warn('Unable to persist journal', error);
      }
    },
    []
  );

  const logSession = useCallback(
    (entry: Omit<JournalEntry, 'id' | 'timestamp'> & { timestamp?: string }) => {
      const newEntry: JournalEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: entry.timestamp ?? new Date().toISOString(),
        ...entry,
      };

      const nextEntries = [newEntry, ...entries];
      persist(nextEntries, favorites);
      return newEntry;
    },
    [entries, favorites, persist]
  );

  const removeEntry = useCallback(
    (id: string) => {
      const nextEntries = entries.filter((entry) => entry.id !== id);
      persist(nextEntries, favorites);
    },
    [entries, favorites, persist]
  );

  const toggleFavorite = useCallback(
    (strainId: string) => {
      const nextFavorites = favorites.includes(strainId)
        ? favorites.filter((id) => id !== strainId)
        : [...favorites, strainId];
      persist(entries, nextFavorites);
    },
    [entries, favorites, persist]
  );

  const clearJournal = useCallback(() => {
    persist([], []);
  }, [persist]);

  const stats = useMemo(() => {
    const favoriteCount = favorites.length;
    const uniqueStrains = new Set(entries.map((entry) => entry.strainId)).size;
    const averageRating =
      entries.length === 0
        ? 0
        : entries.reduce((total, entry) => total + entry.rating, 0) / entries.length;

    return {
      favoriteCount,
      uniqueStrains,
      averageRating: Number(averageRating.toFixed(1)),
      totalSessions: entries.length,
    };
  }, [entries, favorites]);

  return {
    ready,
    entries,
    favorites,
    stats,
    logSession,
    removeEntry,
    toggleFavorite,
    clearJournal,
  };
}
