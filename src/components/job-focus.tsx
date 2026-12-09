import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

interface Pick {
  id: string;
  n: number;
}

const RequestContext = createContext<(id: string) => void>(() => {});
const WatchContext = createContext<Pick | null>(null);

export function JobPicker({ children }: { children: ReactNode }) {
  const [pick, setPick] = useState<Pick | null>(null);
  const request = useCallback((id: string) => {
    setPick({ id, n: Date.now() });
  }, []);
  const watched = useMemo(() => pick, [pick]);
  return (
    <RequestContext.Provider value={request}>
      <WatchContext.Provider value={watched}>{children}</WatchContext.Provider>
    </RequestContext.Provider>
  );
}

export function useRequestJob() {
  return useContext(RequestContext);
}

export function useJobPick() {
  return useContext(WatchContext);
}

export function JobLink({ job, children }: { job: string; children: ReactNode }) {
  const request = useRequestJob();
  return (
    <a
      href="#estimate"
      onClick={() => {
        request(job);
      }}
    >
      {children}
    </a>
  );
}
