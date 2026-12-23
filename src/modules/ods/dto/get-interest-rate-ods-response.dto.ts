import { ApiProperty } from '@nestjs/swagger';
import { EXAMPLES } from '@ukef/constants';

/**
 * The response received from the ODS `legacy_interest_rate` query.
 *
 * Unlike most ODS entities, this one returns data pre-shaped to match the historic data.
 * `DWR_INT_RATE` column names (SCREAMING_SNAKE_CASE), hence the property names here.
 */
export class GetInterestRateOdsResponseDto {
  @ApiProperty({
    description: 'The ODS business key for the interest rate',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.INT_RATE_ID,
  })
  readonly INT_RATE_ID: string;

  @ApiProperty({
    description: 'Interest rate category',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.INT_RATE_CATEGORY,
  })
  readonly INT_RATE_CATEGORY: string;

  @ApiProperty({
    description: 'Interest rate sub-category',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.INT_RATE_SUB_CATEGORY,
  })
  readonly INT_RATE_SUB_CATEGORY: string;

  @ApiProperty({
    description: 'The term of the interest rate, in months',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.INT_RATE_TERM_MONTHS,
  })
  readonly INT_RATE_TERM_MONTHS: number;

  @ApiProperty({
    description: 'The source term of the interest rate',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.SOURCE_INT_RATE_TERM,
  })
  readonly SOURCE_INT_RATE_TERM: string;

  @ApiProperty({
    description: 'The ISO code of the currency',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.CURRENCY_ISO_CODE,
  })
  readonly CURRENCY_ISO_CODE: string;

  @ApiProperty({
    description: 'The interest rate',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.INTEREST_RATE,
  })
  readonly INTEREST_RATE: number;

  @ApiProperty({
    description: 'The Bloomberg key for the interest rate ticker',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.BUK_KEY,
  })
  readonly BUK_KEY: string;

  @ApiProperty({
    description: 'The date and time the interest rate is effective from',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.EFFECTIVE_FROM_DATETIME,
  })
  readonly EFFECTIVE_FROM_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the interest rate is effective until',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.EFFECTIVE_TO_DATETIME,
  })
  readonly EFFECTIVE_TO_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the interest rate was created',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.DATE_CREATED_DATETIME,
  })
  readonly DATE_CREATED_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the interest rate was last updated',
    example: EXAMPLES.ODS.LEGACY_INTEREST_RATE.DATE_LAST_UPDATED_DATETIME,
  })
  readonly DATE_LAST_UPDATED_DATETIME: string;
}
