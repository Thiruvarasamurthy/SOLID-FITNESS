import { describe, expect, it } from 'vitest';
import { fillTemplate, formatRupees, httpsUrl } from '@/lib/format';

describe('shared format helpers', () => {
  it('fills every placeholder and keeps $ sequences literal', () => {
    expect(fillTemplate('{a} and {a} at {b}', { a: '$&', b: 3 })).toBe(
      '$& and $& at 3',
    );
    expect(fillTemplate('{missing}', {})).toBe('{missing}');
  });
  it('formats whole rupees', () => {
    expect(formatRupees(10999)).toBe('₹10,999');
  });
  it.each([
    ['https://example.com/a', 'https://example.com/a'],
    ['http://example.com', null],
    ['https://user:pass@example.com', null],
    ['not a url', null],
    [null, null],
  ])('accepts only credential-free https URLs: %s', (value, expected) => {
    expect(httpsUrl(value)).toBe(expected);
  });
});
