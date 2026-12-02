import { GetInterestRateOdsResponseDto, GetInterestRateResponseDto } from '@ukef/modules/ods/dto';

import { mapInterestRate } from './map-interest-rate';

/**
 * Map ODS `legacy_interest_rate` results, into a more suitable format for consumers.
 * @param {GetInterestRateOdsResponseDto[]} ODS interest rates
 * @returns {GetInterestRateResponseDto[]} Mapped interest rates
 */
export const mapInterestRates = (interestRates: GetInterestRateOdsResponseDto[]): GetInterestRateResponseDto[] => interestRates.map(mapInterestRate);
