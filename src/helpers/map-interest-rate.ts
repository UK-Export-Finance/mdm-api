import { GetInterestRateOdsResponseDto, GetInterestRateResponseDto } from '@ukef/modules/ods/dto';

/**
 * Map an ODS `legacy_interest_rate` result, into a more suitable format for consumers.
 * @param {GetInterestRateOdsResponseDto} ODS interest rate
 * @returns {GetInterestRateResponseDto} Mapped interest rate
 */
export const mapInterestRate = (interestRate: GetInterestRateOdsResponseDto): GetInterestRateResponseDto => ({
  rateId: interestRate.INT_RATE_ID,
  rateCategory: interestRate.INT_RATE_CATEGORY,
  rateSubCategory: interestRate.INT_RATE_SUB_CATEGORY,
  rateTermMonths: interestRate.INT_RATE_TERM_MONTHS,
  rateTerm: interestRate.SOURCE_INT_RATE_TERM,
  currencyIsoCode: interestRate.CURRENCY_ISO_CODE,
  interestRate: interestRate.INTEREST_RATE,
  bukKey: interestRate.BUK_KEY,
  effectiveFrom: interestRate.EFFECTIVE_FROM_DATETIME,
  effectiveTo: interestRate.EFFECTIVE_TO_DATETIME,
  createdAt: interestRate.DATE_CREATED_DATETIME,
  lastUpdated: interestRate.DATE_LAST_UPDATED_DATETIME,
});
