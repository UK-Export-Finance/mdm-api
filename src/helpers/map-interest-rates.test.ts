import { EXAMPLES } from '@ukef/constants';

import { mapInterestRate } from './map-interest-rate';
import { mapInterestRates } from './map-interest-rates';

describe('mapInterestRates', () => {
  it('should return an array of mapped interest rates', () => {
    // Arrange
    const mockInterestRate = EXAMPLES.ODS.LEGACY_INTEREST_RATE;
    const mockInterestRates = [mockInterestRate, mockInterestRate];

    // Act
    const result = mapInterestRates(mockInterestRates);

    // Assert
    const expected = [mapInterestRate(mockInterestRate), mapInterestRate(mockInterestRate)];

    expect(result).toEqual(expected);
  });
});
