import { GetYieldRateOdsResponseDto, GetYieldRateResponseDto } from '@ukef/modules/ods/dto';

import { mapYieldRate } from './map-yield-rate';

/**
 * Map ODS `legacy_yield_rate` results, into a more suitable format for consumers.
 * @param {GetYieldRateOdsResponseDto[]} ODS yield rates
 * @returns {GetYieldRateResponseDto[]} Mapped yield rates
 */
export const mapYieldRates = (yieldRates: GetYieldRateOdsResponseDto[]): GetYieldRateResponseDto[] => yieldRates.map(mapYieldRate);
