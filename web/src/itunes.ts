/** Encode an "Artist - Title" label (as produced by the collection/disk
 *  searches) as a search term. */
function searchTerm(label: string): string {
  return encodeURIComponent(label.replace(' - ', ' ').trim());
}

/** Search URL that opens in the installed iTunes desktop app via the
 *  itms:// protocol handler the app registers. */
export function itunesSearchUrl(label: string): string {
  return `itms://itunes.apple.com/search?term=${searchTerm(label)}&media=music`;
}

/** Apple Music web search, for machines without the iTunes app. */
export function appleMusicWebUrl(label: string): string {
  return `https://music.apple.com/search?term=${searchTerm(label)}`;
}

/** Create a list item showing `label` plus a link that searches in the
 *  iTunes app, with an Apple Music web fallback. */
export function buildNotFoundItem(label: string): HTMLLIElement {
  const li = document.createElement('li');
  li.append(`${label} `);

  const app = document.createElement('a');
  app.href = itunesSearchUrl(label);
  app.textContent = '(search iTunes)';
  li.appendChild(app);

  li.append(' ');
  const web = document.createElement('a');
  web.href = appleMusicWebUrl(label);
  web.target = '_blank';
  web.rel = 'noopener noreferrer';
  web.textContent = '(web)';
  li.appendChild(web);
  return li;
}
