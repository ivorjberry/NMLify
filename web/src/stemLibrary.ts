import { hasGeneratedStem } from './generatedStems';
import { isStemEntry, type NmlEntry } from './nml';

export const DEFAULT_STEM_MARKER = 'STEM';

/** Markers are single Comment 2 tokens, so strip whitespace; blank falls back to the default. */
export function normalizeStemMarker(value: string | null | undefined): string {
  return (value ?? '').replace(/\s+/g, '') || DEFAULT_STEM_MARKER;
}

function entryKey(entry: NmlEntry): string {
  const location = entry.LOCATION;
  return `${location?.['@VOLUME'] ?? ''}${location?.['@DIR'] ?? ''}${location?.['@FILE'] ?? ''}`
    .toLowerCase();
}

function withStemMarker(entry: NmlEntry, marker: string): NmlEntry {
  const info = entry.INFO ?? {};
  const existing = typeof info['@COMMENT2'] === 'string' ? info['@COMMENT2'].trim() : '';
  if (hasStemCommentMarker(entry, marker)) return entry;

  return {
    ...entry,
    INFO: {
      ...info,
      '@COMMENT2': existing ? `${existing} ${marker}` : marker,
    },
  };
}

export function hasStemCommentMarker(
  entry: NmlEntry,
  marker: string = DEFAULT_STEM_MARKER,
): boolean {
  const wanted = normalizeStemMarker(marker).toUpperCase();
  const value = entry.INFO?.['@COMMENT2'];
  return typeof value === 'string' && value
    .split(/\s+/)
    .some((token) => token.toUpperCase() === wanted);
}

/** Build a de-duplicated playlist of packaged and verified generated stems. */
export function buildAllStemEntries(
  collection: readonly NmlEntry[],
  generatedStemPaths: ReadonlySet<string>,
  addCommentMarker: boolean,
  marker: string = DEFAULT_STEM_MARKER,
): NmlEntry[] {
  const normalizedMarker = normalizeStemMarker(marker);
  const entries: NmlEntry[] = [];
  const seen = new Set<string>();

  for (const entry of collection) {
    if (!isStemEntry(entry) && !hasGeneratedStem(entry, generatedStemPaths)) continue;
    const key = entryKey(entry);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    entries.push(addCommentMarker ? withStemMarker(entry, normalizedMarker) : entry);
  }

  return entries;
}
