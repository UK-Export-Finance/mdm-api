import { ApiProperty } from '@nestjs/swagger';
import { EXAMPLES } from '@ukef/constants';

/**
 * The response received from the ODS `legacy_currency_exchange_rate` query.
 *
 * Unlike most ODS entities, this one returns data pre-shaped to match the historic CEDAR
 * `DWD_CURRENCY_EXCHANGE_RATE` column names (SCREAMING_SNAKE_CASE), hence the property names here.
 */
export class GetCurrencyExchangeRateOdsResponseDto {
  @ApiProperty({
    description: 'The ODS business key for the currency exchange rate',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.EXCHANGE_RATE_ID,
  })
  readonly EXCHANGE_RATE_ID: string;

  @ApiProperty({
    description: 'The ODS business key for the source currency',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.SOURCE_CURRENCY_ID,
  })
  readonly SOURCE_CURRENCY_ID: string;

  @ApiProperty({
    description: 'The ODS business key for the target currency',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.TARGET_CURRENCY_ID,
  })
  readonly TARGET_CURRENCY_ID: string;

  @ApiProperty({
    description: 'The source/target currency pair',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.SOURCE_TARGET_CURRENCY_PAIR,
  })
  readonly SOURCE_TARGET_CURRENCY_PAIR: string;

  @ApiProperty({
    description: 'The bid price',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.PX_BID_PRICE,
  })
  readonly PX_BID_PRICE: number;

  @ApiProperty({
    description: 'The ask price',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.PX_ASK_PRICE,
  })
  readonly PX_ASK_PRICE: number;

  @ApiProperty({
    description: 'The last price',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.PX_LAST_PRICE,
  })
  readonly PX_LAST_PRICE: number;

  @ApiProperty({
    description: 'The mid price',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.PX_MID_PRICE,
  })
  readonly PX_MID_PRICE: number;

  @ApiProperty({
    description: 'The date and time the exchange rate was created',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.DATE_CREATED_DATETIME,
  })
  readonly DATE_CREATED_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the exchange rate was last updated',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.DATE_LAST_UPDATED_DATETIME,
  })
  readonly DATE_LAST_UPDATED_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the exchange rate is effective from',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.EFFECTIVE_FROM_DATETIME,
  })
  readonly EFFECTIVE_FROM_DATETIME: string;

  @ApiProperty({
    description: 'The date and time the exchange rate is effective until',
    example: EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE.EFFECTIVE_TO_DATETIME,
  })
  readonly EFFECTIVE_TO_DATETIME: string;
}
