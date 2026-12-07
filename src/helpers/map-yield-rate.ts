import { GetYieldRateOdsResponseDto, GetYieldRateResponseDto } from '@ukef/modules/ods/dto';

/**
 * Map an ODS `legacy_yield_rate` result, into a more suitable format for consumers.
 * @param {GetYieldRateOdsResponseDto} ODS yield rate
 * @returns {GetYieldRateResponseDto} Mapped yield rate
 */
export const mapYieldRate = (yieldRate: GetYieldRateOdsResponseDto): GetYieldRateResponseDto => ({
  id: yieldRate.YIELD_ID,
  shortName: yieldRate.YIELD_RATE_SHORT_NAME,
  bidPrice: yieldRate.PX_BID_PRICE,
  askPrice: yieldRate.PX_ASK_PRICE,
  lastPrice: yieldRate.PX_LAST_PRICE,
  futureMonthYear: yieldRate.FUTURE_MONTH_YEAR,
  sourceErrorCode: yieldRate.SOURCE_ERROR_CODE,
  sourceUpdateTimestamp: yieldRate.SOURCE_UPDATE_TIMESTAMP,
  yieldIndex: yieldRate.YIELD_INDEX,
  effectiveFrom: yieldRate.EFFECTIVE_FROM_DATETIME,
  effectiveTo: yieldRate.EFFECTIVE_TO_DATETIME,
  createdAt: yieldRate.DATE_CREATE_DATETIME,
  lastUpdated: yieldRate.DATE_LAST_UPDATED_DATETIME,
});
