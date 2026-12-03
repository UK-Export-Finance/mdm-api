import { ApiProperty } from '@nestjs/swagger';
import { EXAMPLES } from '@ukef/constants';

/**
 * The response DTO for the GET /ods/currencies/exchange endpoint.
 * This is mapped from the response received from the ODS `legacy_currency_exchange_rate` query in
 * {@link GetCurrencyExchangeRateOdsResponseDto}.
 */
export class GetCurrencyExchangeRateResponseDto {
  @ApiProperty({
    description: 'The ODS business key for the currency exchange rate',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.ID,
  })
  readonly id: string;

  @ApiProperty({
    description: 'The ODS business key for the source currency',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.SOURCE_CURRENCY_ID,
  })
  readonly sourceCurrencyId: string;

  @ApiProperty({
    description: 'The ODS business key for the target currency',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.TARGET_CURRENCY_ID,
  })
  readonly targetCurrencyId: string;

  @ApiProperty({
    description: 'The source/target currency pair',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.CURRENCY_PAIR,
  })
  readonly currencyPair: string;

  @ApiProperty({
    description: 'The bid price',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.BID_PRICE,
  })
  readonly bidPrice: number;

  @ApiProperty({
    description: 'The ask price',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.ASK_PRICE,
  })
  readonly askPrice: number;

  @ApiProperty({
    description: 'The last price',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.LAST_PRICE,
  })
  readonly lastPrice: number;

  @ApiProperty({
    description: 'The mid price',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.MID_PRICE,
  })
  readonly midPrice: number;

  @ApiProperty({
    description: 'The date and time the exchange rate was created',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.CREATED,
  })
  readonly createdAt: string;

  @ApiProperty({
    description: 'The date and time the exchange rate was last updated',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.UPDATED,
  })
  readonly lastUpdated: string;

  @ApiProperty({
    description: 'The date and time the exchange rate is effective from',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.EFFECTIVE_FROM,
  })
  readonly effectiveFrom: string;

  @ApiProperty({
    description: 'The date and time the exchange rate is effective until',
    example: EXAMPLES.LEGACY_CURRENCY_EXCHANGE_RATE.EFFECTIVE_TO,
  })
  readonly effectiveTo: string;
}
