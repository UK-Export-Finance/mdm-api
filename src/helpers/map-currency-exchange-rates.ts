import { GetCurrencyExchangeRateOdsResponseDto, GetCurrencyExchangeRateResponseDto } from '@ukef/modules/ods/dto';

import { mapCurrencyExchangeRate } from './map-currency-exchange-rate';

/**
 * Map ODS `legacy_currency_exchange_rate` results, into a more suitable format for consumers.
 * @param {GetCurrencyExchangeRateOdsResponseDto[]} ODS currency exchange rates
 * @returns {GetCurrencyExchangeRateResponseDto[]} Mapped currency exchange rates
 */
export const mapCurrencyExchangeRates = (currencyExchangeRates: GetCurrencyExchangeRateOdsResponseDto[]): GetCurrencyExchangeRateResponseDto[] =>
  currencyExchangeRates.map(mapCurrencyExchangeRate);
