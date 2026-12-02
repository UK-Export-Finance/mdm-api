import { EXAMPLES } from '@ukef/constants';

import { mapCurrencyExchangeRate } from './map-currency-exchange-rate';
import { mapCurrencyExchangeRates } from './map-currency-exchange-rates';

describe('mapCurrencyExchangeRates', () => {
  it('should return an array of mapped currency exchange rates', () => {
    // Arrange
    const mockCurrencyExchangeRate = EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE;
    const mockCurrencyExchangeRates = [mockCurrencyExchangeRate, mockCurrencyExchangeRate];

    // Act
    const result = mapCurrencyExchangeRates(mockCurrencyExchangeRates);

    // Assert
    const expected = [mapCurrencyExchangeRate(mockCurrencyExchangeRate), mapCurrencyExchangeRate(mockCurrencyExchangeRate)];

    expect(result).toEqual(expected);
  });
});
