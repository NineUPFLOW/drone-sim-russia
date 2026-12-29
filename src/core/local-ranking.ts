const STORAGE_KEY = 'skyward.local-ranking.v1';
export type LocalFlightRecord = {
  id: string;
  cityId: string;
  mode: string;
  elapsedSeconds: number;
  recordedAt: string;
};

function readRecords(): LocalFlightRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter((row): row is LocalFlightRecord =>
      !!row &&
      typeof row === 'object' &&
      typeof row.id === 'string' &&
      typeof row.cityId === 'string' &&
      typeof row.mode === 'string' &&
      typeof row.elapsedSeconds === 'number' &&
      Number.isFinite(row.elapsedSeconds) &&
      row.elapsedSeconds >= 0 &&
      typeof row.recordedAt === 'string'
    );
  } catch {
    return [];
  }
}

export function getLocalRanking(limit = 50): LocalFlightRecord[] {
  return readRecords()
    .sort((a, b) => b.elapsedSeconds - a.elapsedSeconds || a.recordedAt.localeCompare(b.recordedAt))
    .slice(0, Math.max(1, Math.min(100, Math.floor(limit))));
}

export function recordLocalFlight(
  flight: Omit<LocalFlightRecord, 'id' | 'recordedAt'>,
): LocalFlightRecord[] {
  const record: LocalFlightRecord = {
    ...flight,
    id: crypto.randomUUID(),
    recordedAt: new Date().toISOString(),
  };
  const next = [...readRecords(), record]
    .sort((a, b) => b.elapsedSeconds - a.elapsedSeconds)
    .slice(0, 100);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // The flight is still complete even when browser storage is unavailable.
  }
  return next;
}

export function clearLocalRanking(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be disabled by the browser.
  }
}
