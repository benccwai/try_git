import { describe, expect, it } from 'vitest';
import { getMarketInfo, listMarkets } from '@studio/lobby';

describe('Ontario market (acceptance)', () => {
  it('is listed next to the existing markets', () => {
    expect([...listMarkets()].sort()).toEqual(['mt', 'on', 'se', 'uk']);
  });

  it('has the name, currency and games from the market sheet', () => {
    const market = getMarketInfo('on', 'en');
    expect(market.code).toBe('on');
    expect(market.name).toBe('Ontario');
    expect(market.currency).toBe('CAD');
    expect(market.games).toEqual(['starfall', 'tidepool']);
  });

  it('applies the Ontario play rules', () => {
    const market = getMarketInfo('on', 'en');
    expect(market.autoplay).toBe(false);
    expect(market.minSpinMs).toBe(2500);
  });

  it('displays the maximum bet in dollars', () => {
    expect(getMarketInfo('on', 'en').maxBet).toBe('$100.00');
    expect(getMarketInfo('on', 'fr').maxBet).toBe('$100.00');
  });

  it('shows the English helpline and licence text', () => {
    const market = getMarketInfo('on', 'en');
    expect(market.helpline).toBe('ConnexOntario: 1-866-531-2600');
    expect(market.licence).toBe('Registered with the Alcohol and Gaming Commission of Ontario');
  });

  it('shows the French helpline and licence text', () => {
    const market = getMarketInfo('on', 'fr');
    expect(market.name).toBe('Ontario');
    expect(market.helpline).toBe('ConnexOntario : 1 866 531-2600');
    expect(market.licence).toBe("Inscrit auprès de la Commission des alcools et des jeux de l'Ontario");
  });

  it('is complete', () => {
    expect(getMarketInfo('on', 'en')).toEqual({
      code: 'on',
      name: 'Ontario',
      currency: 'CAD',
      maxBet: '$100.00',
      autoplay: false,
      minSpinMs: 2500,
      helpline: 'ConnexOntario: 1-866-531-2600',
      licence: 'Registered with the Alcohol and Gaming Commission of Ontario',
      games: ['starfall', 'tidepool'],
    });
  });

  it('leaves the other markets alone', () => {
    expect(getMarketInfo('uk', 'en').games).toEqual(['starfall', 'emberfox']);
    expect(getMarketInfo('mt', 'en').maxBet).toBe('€100.00');
    expect(getMarketInfo('se', 'fr').name).toBe('Suède');
    expect(() => getMarketInfo('qc', 'en')).toThrow('Unknown market: qc');
  });
});
