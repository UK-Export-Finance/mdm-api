import { ApiProperty } from '@nestjs/swagger';
import { EXAMPLES } from '@ukef/constants';

/**
 * The response received from the ODS `legacy_yield_rate` query.
 *
 * Unlike most ODS entities, this one returns data pre-shaped to match the historic CEDAR
 * `DWR_YIELD_RATE` column names (SCREAMING_SNAKE_CASE), hence the property names here.
 */
export class GetYieldRateOdsResponseDto {
  @ApiProperty({
    description: 'The ODS business key for the yield rate',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.YIELD_ID,
  })
  readonly YIELD_ID: string;

  @ApiProperty({
    description: 'A short name describing the yield rate',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.YIELD_RATE_SHORT_NAME,
  })
  readonly YIELD_RATE_SHORT_NAME: string;

  @ApiProperty({
    description: 'The bid price of the yield rate',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.PX_BID_PRICE,
  })
  readonly PX_BID_PRICE: number;

  @ApiProperty({
    description: 'The ask price of the yield rate',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.PX_ASK_PRICE,
  })
  readonly PX_ASK_PRICE: number;

  @ApiProperty({
    description: 'The last price of the yield rate',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.PX_LAST_PRICE,
  })
  readonly PX_LAST_PRICE: number;

  @ApiProperty({
    description: 'The future month/year of the yield rate - not currently populated by ODS',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.FUTURE_MONTH_YEAR,
    nullable: true,
  })
  readonly FUTURE_MONTH_YEAR: string | null;

  @ApiProperty({
    description: 'The source error code of the yield rate',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.SOURCE_ERROR_CODE,
  })
  readonly SOURCE_ERROR_CODE: number;

  @ApiProperty({
    description: 'The source update timestamp of the yield rate',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.SOURCE_UPDATE_TIMESTAMP,
  })
  readonly SOURCE_UPDATE_TIMESTAMP: string;

  @ApiProperty({
    description: 'The Bloomberg ticker code for the yield rate',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.YIELD_INDEX,
  })
  readonly YIELD_INDEX: string;

  @ApiProperty({
    description: 'The date and time the yield rate was created',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.DATE_CREATE_DATETIME,
  })
  readonly DATE_CREATE_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the yield rate was last updated',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.DATE_LAST_UPDATED_DATETIME,
  })
  readonly DATE_LAST_UPDATED_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the yield rate is effective until',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.EFFECTIVE_TO_DATETIME,
  })
  readonly EFFECTIVE_TO_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the yield rate is effective from',
    example: EXAMPLES.ODS.LEGACY_YIELD_RATE.EFFECTIVE_FROM_DATETIME,
  })
  readonly EFFECTIVE_FROM_DATETIME: string;
}
