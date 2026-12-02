import { ApiProperty } from '@nestjs/swagger';
import { EXAMPLES } from '@ukef/constants';

/**
 * The response DTO for the GET /ods/interest-rates endpoint.
 * This is mapped from the response received from the ODS `legacy_interest_rate` query in {@link GetInterestRateOdsResponseDto}.
 */
export class GetInterestRateResponseDto {
  @ApiProperty({
    description: 'The ODS business key for the interest rate',
    example: EXAMPLES.LEGACY_INTEREST_RATE.ID,
  })
  readonly rateId: string;

  @ApiProperty({
    description: 'Interest rate category',
    example: EXAMPLES.LEGACY_INTEREST_RATE.CATEGORY,
  })
  readonly rateCategory: string;

  @ApiProperty({
    description: 'Interest rate sub-category',
    example: EXAMPLES.LEGACY_INTEREST_RATE.SUB_CATEGORY,
  })
  readonly rateSubCategory: string;

  @ApiProperty({
    description: 'The term of the interest rate, in months',
    example: EXAMPLES.LEGACY_INTEREST_RATE.TERM_MONTHS,
  })
  readonly rateTermMonths: number;

  @ApiProperty({
    description: 'The source term of the interest rate',
    example: EXAMPLES.LEGACY_INTEREST_RATE.SOURCE_TERM,
  })
  readonly rateTerm: string;

  @ApiProperty({
    description: 'The ISO code of the currency',
    example: EXAMPLES.LEGACY_INTEREST_RATE.CURRENCY,
  })
  readonly currencyIsoCode: string;

  @ApiProperty({
    description: 'The interest rate',
    example: EXAMPLES.LEGACY_INTEREST_RATE.INTEREST_RATE,
  })
  readonly interestRate: number;

  @ApiProperty({
    description: 'The Bloomberg key for the interest rate ticker',
    example: EXAMPLES.LEGACY_INTEREST_RATE.BUK_KEY,
  })
  readonly bukKey: string;

  @ApiProperty({
    description: 'The date and time the interest rate is effective from',
    example: EXAMPLES.LEGACY_INTEREST_RATE.EFFECTIVE_FROM,
  })
  readonly effectiveFrom: string;

  @ApiProperty({
    description: 'The date and time the interest rate is effective until',
    example: EXAMPLES.LEGACY_INTEREST_RATE.EFFECTIVE_TO,
  })
  readonly effectiveTo: string;

  @ApiProperty({
    description: 'The date and time the interest rate was created',
    example: EXAMPLES.LEGACY_INTEREST_RATE.CREATED,
  })
  readonly createdAt: string;

  @ApiProperty({
    description: 'The date and time the interest rate was last updated',
    example: EXAMPLES.LEGACY_INTEREST_RATE.UPDATED,
  })
  readonly lastUpdated: string;
}
