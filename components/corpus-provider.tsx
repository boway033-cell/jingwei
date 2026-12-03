"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { seedEntries } from "@/lib/content";
import {
  getLibraryServerSnapshot,
  getLibrarySnapshot,
  mergeCorpus,
  saveLibrary,
  subscribeLibrary,
  type LibraryState,
} from "@/lib/storage";
import { entryKey, type Entry, type Kind } from "@/lib/types";

interface CorpusValue {
  ready: boolean;
  entries: Entry[];
  library: LibraryState;
  get: (kind: Kind, slug: string) => Entry | undefined;
  apply: (entry: Entry) => void;
  restore: (kind: Kind, slug: string) => void;
  clearLibrary: () => void;
  replaceLibrary: (library: LibraryState) => void;
  overrideCount: number;
}

const CorpusContext = createContext<CorpusValue | null>(null);

function subscribeHydration() {
  return () => {};
}

export function CorpusProvider({ children }: { children: React.ReactNode }) {
  const library = useSyncExternalStore(subscribeLibrary, getLibrarySnapshot, getLibraryServerSnapshot);
  const ready = useSyncExternalStore(subscribeHydration, () => true, () => false);

  const value = useMemo<CorpusValue>(() => {
    const entries = mergeCorpus(seedEntries, library);
    const map = new Map(entries.map((entry) => [entryKey(entry.kind, entry.slug), entry]));
    return {
      ready,
      entries,
      library,
      overrideCount: Object.keys(library.overrides).length,
      get: (kind, slug) => map.get(entryKey(kind, slug)),
      apply: (entry) => {
        const current = getLibrarySnapshot();
        const updatedAt = new Date().toISOString();
        saveLibrary({
          version: 1,
          updatedAt,
          overrides: {
            ...current.overrides,
            [entryKey(entry.kind, entry.slug)]: { ...entry, local: true, updatedAt },
          },
        });
      },
      restore: (kind, slug) => {
        const current = getLibrarySnapshot();
        const overrides = { ...current.overrides };
        delete overrides[entryKey(kind, slug)];
        saveLibrary({ version: 1, updatedAt: new Date().toISOString(), overrides });
      },
      clearLibrary: () => saveLibrary({ version: 1, overrides: {}, updatedAt: new Date().toISOString() }),
      replaceLibrary: (next) => saveLibrary({ ...next, version: 1 }),
    };
  }, [library, ready]);

  return <CorpusContext.Provider value={value}>{children}</CorpusContext.Provider>;
}

export function useCorpus() {
  const value = useContext(CorpusContext);
  if (!value) throw new Error("useCorpus 必须在 CorpusProvider 内使用");
  return value;
}
