import { EXAMPLES } from '@ukef/constants';

import { mapYieldRate } from './map-yield-rate';
import { mapYieldRates } from './map-yield-rates';

describe('mapYieldRates', () => {
  it('should return an array of mapped yield rates', () => {
    // Arrange
    const mockYieldRate = EXAMPLES.ODS.LEGACY_YIELD_RATE;
    const mockYieldRates = [mockYieldRate, mockYieldRate];

    // Act
    const result = mapYieldRates(mockYieldRates);

    // Assert
    const expected = [mapYieldRate(mockYieldRate), mapYieldRate(mockYieldRate)];

    expect(result).toEqual(expected);
  });
});
