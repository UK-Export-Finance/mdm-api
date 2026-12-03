import { ApiProperty } from '@nestjs/swagger';
import { EXAMPLES } from '@ukef/constants';

/**
 * The response DTO for the GET /ods/yield-rates endpoint.
 * This is mapped from the response received from the ODS `legacy_yield_rate` query in {@link GetYieldRateOdsResponseDto}.
 */
export class GetYieldRateResponseDto {
  @ApiProperty({
    description: 'The ODS business key for the yield rate',
    example: EXAMPLES.LEGACY_YIELD_RATE.ID,
  })
  readonly id: string;

  @ApiProperty({
    description: 'A short name describing the yield rate',
    example: EXAMPLES.LEGACY_YIELD_RATE.SHORT_NAME,
  })
  readonly shortName: string;

  @ApiProperty({
    description: 'The bid price of the yield rate',
    example: EXAMPLES.LEGACY_YIELD_RATE.BID_PRICE,
  })
  readonly bidPrice: number;

  @ApiProperty({
    description: 'The ask price of the yield rate',
    example: EXAMPLES.LEGACY_YIELD_RATE.ASK_PRICE,
  })
  readonly askPrice: number;

  @ApiProperty({
    description: 'The last price of the yield rate',
    example: EXAMPLES.LEGACY_YIELD_RATE.LAST_PRICE,
  })
  readonly lastPrice: number;

  @ApiProperty({
    description: 'The future month/year of the yield rate - not currently populated by ODS',
    example: EXAMPLES.LEGACY_YIELD_RATE.FUTURE_MONTH_YEAR,
    nullable: true,
  })
  readonly futureMonthYear: string | null;

  @ApiProperty({
    description: 'The source error code of the yield rate',
    example: EXAMPLES.LEGACY_YIELD_RATE.SOURCE_ERROR_CODE,
  })
  readonly sourceErrorCode: number;

  @ApiProperty({
    description: 'The source update timestamp of the yield rate',
    example: EXAMPLES.LEGACY_YIELD_RATE.SOURCE_UPDATE_TIMESTAMP,
  })
  readonly sourceUpdateTimestamp: string;

  @ApiProperty({
    description: 'The Bloomberg ticker code for the yield rate',
    example: EXAMPLES.LEGACY_YIELD_RATE.YIELD_INDEX,
  })
  readonly yieldIndex: string;

  @ApiProperty({
    description: 'The date and time the yield rate was created',
    example: EXAMPLES.LEGACY_YIELD_RATE.CREATED,
  })
  readonly createdAt: string;

  @ApiProperty({
    description: 'The date and time the yield rate was last updated',
    example: EXAMPLES.LEGACY_YIELD_RATE.UPDATED,
  })
  readonly lastUpdated: string;

  @ApiProperty({
    description: 'The date and time the yield rate is effective until',
    example: EXAMPLES.LEGACY_YIELD_RATE.EFFECTIVE_TO,
  })
  readonly effectiveTo: string;

  @ApiProperty({
    description: 'The date and time the yield rate is effective from',
    example: EXAMPLES.LEGACY_YIELD_RATE.EFFECTIVE_FROM,
  })
  readonly effectiveFrom: string;
}
