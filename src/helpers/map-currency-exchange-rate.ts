import { GetCurrencyExchangeRateOdsResponseDto, GetCurrencyExchangeRateResponseDto } from '@ukef/modules/ods/dto';

/**
 * Map an ODS `legacy_currency_exchange_rate` result, into a more suitable format for consumers.
 * @param {GetCurrencyExchangeRateOdsResponseDto} ODS currency exchange rate
 * @returns {GetCurrencyExchangeRateResponseDto} Mapped currency exchange rate
 */
export const mapCurrencyExchangeRate = (currencyExchangeRate: GetCurrencyExchangeRateOdsResponseDto): GetCurrencyExchangeRateResponseDto => ({
  id: currencyExchangeRate.EXCHANGE_RATE_ID,
  sourceCurrencyId: currencyExchangeRate.SOURCE_CURRENCY_ID,
  targetCurrencyId: currencyExchangeRate.TARGET_CURRENCY_ID,
  currencyPair: currencyExchangeRate.SOURCE_TARGET_CURRENCY_PAIR,
  bidPrice: currencyExchangeRate.PX_BID_PRICE,
  askPrice: currencyExchangeRate.PX_ASK_PRICE,
  lastPrice: currencyExchangeRate.PX_LAST_PRICE,
  midPrice: currencyExchangeRate.PX_MID_PRICE,
  createdAt: currencyExchangeRate.DATE_CREATED_DATETIME,
  lastUpdated: currencyExchangeRate.DATE_LAST_UPDATED_DATETIME,
  effectiveFrom: currencyExchangeRate.EFFECTIVE_FROM_DATETIME,
  effectiveTo: currencyExchangeRate.EFFECTIVE_TO_DATETIME,
});
