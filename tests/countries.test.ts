import { countries, countryMap } from '../src';

test('lists every ISO 3166-1 country and area once', () => {
  expect(countries).toHaveLength(249);
  expect(countryMap.size).toBe(249);
  for (const code of ['AX', 'BQ', 'BV', 'HM', 'TF']) expect(countryMap.has(code)).toBe(true);
});

test('gives each country its own flag and names', () => {
  for (const { code, flag, nameZh, nameEn } of countries) {
    const letters = [...code].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65);
    expect(flag).toBe(String.fromCodePoint(...letters));
    expect(nameZh.trim()).not.toBe('');
    expect(nameEn.trim()).not.toBe('');
  }
  expect(new Set(countries.map(({ nameZh }) => nameZh)).size).toBe(countries.length);
});
