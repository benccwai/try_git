import { describe, expect, it } from 'vitest';
import { getMarketInfo, listMarkets } from '@studio/lobby';

describe('lobby markets (baseline)', () => {
  it('lists the existing markets', () => {
    expect(listMarkets()).toEqual(expect.arrayContaining(['uk', 'mt', 'se']));
  });

  it('describes the United Kingdom', () => {
    expect(getMarketInfo('uk', 'en')).toEqual({
      code: 'uk',
      name: 'United Kingdom',
      currency: 'GBP',
      maxBet: '£5.00',
      autoplay: false,
      minSpinMs: 2500,
      helpline: 'National Gambling Helpline: 0808 8020 133',
      licence: 'Licensed and regulated by the Gambling Commission',
      games: ['starfall', 'emberfox'],
    });
  });

  it('describes Malta', () => {
    expect(getMarketInfo('mt', 'en')).toEqual({
      code: 'mt',
      name: 'Malta',
      currency: 'EUR',
      maxBet: '€100.00',
      autoplay: true,
      minSpinMs: 0,
      helpline: 'Responsible Gaming Foundation: 1777',
      licence: 'Licensed by the Malta Gaming Authority',
      games: ['starfall', 'emberfox', 'tidepool'],
    });
  });

  it('describes Sweden', () => {
    expect(getMarketInfo('se', 'en')).toEqual({
      code: 'se',
      name: 'Sweden',
      currency: 'SEK',
      maxBet: '1000.00 kr',
      autoplay: false,
      minSpinMs: 3000,
      helpline: 'Stödlinjen: 020-81 91 00',
      licence: 'Licensed by the Swedish Gambling Authority',
      games: ['starfall', 'tidepool'],
    });
  });

  it('translates market texts to French', () => {
    const uk = getMarketInfo('uk', 'fr');
    expect(uk.name).toBe('Royaume-Uni');
    expect(uk.helpline).toBe("Ligne d'aide nationale : 0808 8020 133");
    expect(uk.licence).toBe('Licence délivrée par la Gambling Commission');
    expect(getMarketInfo('mt', 'fr').name).toBe('Malte');
    expect(getMarketInfo('se', 'fr').licence).toBe("Licence délivrée par l'autorité suédoise des jeux");
  });

  it('uses English for a locale it does not know', () => {
    expect(getMarketInfo('se', 'de').name).toBe('Sweden');
  });

  it('rejects a market it does not know', () => {
    expect(() => getMarketInfo('xx', 'en')).toThrow('Unknown market: xx');
  });
});
