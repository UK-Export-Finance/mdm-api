import { EXAMPLES } from '@ukef/constants';

import { mapCurrencyExchangeRate } from './map-currency-exchange-rate';

describe('mapCurrencyExchangeRate', () => {
  it('should return a mapped currency exchange rate', () => {
    // Arrange
    const mockCurrencyExchangeRate = EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE;

    // Act
    const result = mapCurrencyExchangeRate(mockCurrencyExchangeRate);

    // Assert
    const expected = {
      id: mockCurrencyExchangeRate.EXCHANGE_RATE_ID,
      sourceCurrencyId: mockCurrencyExchangeRate.SOURCE_CURRENCY_ID,
      targetCurrencyId: mockCurrencyExchangeRate.TARGET_CURRENCY_ID,
      currencyPair: mockCurrencyExchangeRate.SOURCE_TARGET_CURRENCY_PAIR,
      bidPrice: mockCurrencyExchangeRate.PX_BID_PRICE,
      askPrice: mockCurrencyExchangeRate.PX_ASK_PRICE,
      lastPrice: mockCurrencyExchangeRate.PX_LAST_PRICE,
      midPrice: mockCurrencyExchangeRate.PX_MID_PRICE,
      createdAt: mockCurrencyExchangeRate.DATE_CREATED_DATETIME,
      lastUpdated: mockCurrencyExchangeRate.DATE_LAST_UPDATED_DATETIME,
      effectiveFrom: mockCurrencyExchangeRate.EFFECTIVE_FROM_DATETIME,
      effectiveTo: mockCurrencyExchangeRate.EFFECTIVE_TO_DATETIME,
    };

    expect(result).toEqual(expected);
  });
});
