/** Build an Apple Music / iTunes store search URL for an
 *  "Artist - Title" label (as produced by the collection/disk searches). */
export function itunesSearchUrl(label: string): string {
  const term = label.replace(' - ', ' ').trim();
  return `https://music.apple.com/search?term=${encodeURIComponent(term)}`;
}

/** Create a list item showing `label` plus a link that opens an iTunes
 *  store search for it in a new tab. */
export function buildNotFoundItem(label: string): HTMLLIElement {
  const li = document.createElement('li');
  li.append(`${label} `);
  const a = document.createElement('a');
  a.href = itunesSearchUrl(label);
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = '(search iTunes)';
  li.appendChild(a);
  return li;
}
