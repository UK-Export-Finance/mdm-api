import { EXAMPLES } from '@ukef/constants';

import { mapYieldRate } from './map-yield-rate';

describe('mapYieldRate', () => {
  it('should return a mapped yield rate', () => {
    // Arrange
    const mockYieldRate = EXAMPLES.ODS.LEGACY_YIELD_RATE;

    // Act
    const result = mapYieldRate(mockYieldRate);

    // Assert
    const expected = {
      id: mockYieldRate.YIELD_ID,
      shortName: mockYieldRate.YIELD_RATE_SHORT_NAME,
      bidPrice: mockYieldRate.PX_BID_PRICE,
      askPrice: mockYieldRate.PX_ASK_PRICE,
      lastPrice: mockYieldRate.PX_LAST_PRICE,
      futureMonthYear: mockYieldRate.FUTURE_MONTH_YEAR,
      sourceErrorCode: mockYieldRate.SOURCE_ERROR_CODE,
      sourceUpdateTimestamp: mockYieldRate.SOURCE_UPDATE_TIMESTAMP,
      yieldIndex: mockYieldRate.YIELD_INDEX,
      effectiveFrom: mockYieldRate.EFFECTIVE_FROM_DATETIME,
      effectiveTo: mockYieldRate.EFFECTIVE_TO_DATETIME,
      createdAt: mockYieldRate.DATE_CREATE_DATETIME,
      lastUpdated: mockYieldRate.DATE_LAST_UPDATED_DATETIME,
    };

    expect(result).toEqual(expected);
  });
});
