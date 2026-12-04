import { describe, expect, it } from 'vitest';
import { appleMusicWebUrl, itunesSearchUrl } from './itunes';

describe('iTunes search URLs', () => {
  const label = 'Daft Punk - One More Time & More';

  it('opens the iTunes app via itms:// with the artist and title encoded', () => {
    expect(itunesSearchUrl(label)).toBe(
      'itms://itunes.apple.com/search?term=Daft%20Punk%20One%20More%20Time%20%26%20More&media=music',
    );
  });

  it('keeps an Apple Music web fallback', () => {
    expect(appleMusicWebUrl(label)).toBe(
      'https://music.apple.com/search?term=Daft%20Punk%20One%20More%20Time%20%26%20More',
    );
  });
});
