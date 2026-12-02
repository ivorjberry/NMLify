import { describe, expect, it } from 'vitest';
import { itunesSearchUrl } from './itunes';

describe('itunesSearchUrl', () => {
  it('searches for artist and title, URL-encoded', () => {
    expect(itunesSearchUrl('Daft Punk - One More Time & More')).toBe(
      'https://music.apple.com/search?term=Daft%20Punk%20One%20More%20Time%20%26%20More',
    );
  });
});
