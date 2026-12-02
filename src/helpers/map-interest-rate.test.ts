import { EXAMPLES } from '@ukef/constants';

import { mapInterestRate } from './map-interest-rate';

describe('mapInterestRate', () => {
  it('should return a mapped interest rate', () => {
    // Arrange
    const mockInterestRate = EXAMPLES.ODS.LEGACY_INTEREST_RATE;

    // Act
    const result = mapInterestRate(mockInterestRate);

    // Assert
    const expected = {
      rateId: mockInterestRate.INT_RATE_ID,
      rateCategory: mockInterestRate.INT_RATE_CATEGORY,
      rateSubCategory: mockInterestRate.INT_RATE_SUB_CATEGORY,
      rateTermMonths: mockInterestRate.INT_RATE_TERM_MONTHS,
      rateTerm: mockInterestRate.SOURCE_INT_RATE_TERM,
      currencyIsoCode: mockInterestRate.CURRENCY_ISO_CODE,
      interestRate: mockInterestRate.INTEREST_RATE,
      bukKey: mockInterestRate.BUK_KEY,
      effectiveFrom: mockInterestRate.EFFECTIVE_FROM_DATETIME,
      effectiveTo: mockInterestRate.EFFECTIVE_TO_DATETIME,
      createdAt: mockInterestRate.DATE_CREATED_DATETIME,
      lastUpdated: mockInterestRate.DATE_LAST_UPDATED_DATETIME,
    };

    expect(result).toEqual(expected);
  });
});
