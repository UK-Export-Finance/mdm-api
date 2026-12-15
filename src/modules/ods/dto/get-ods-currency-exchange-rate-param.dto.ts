import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsISO4217CurrencyCode, IsOptional } from 'class-validator';
import { EXAMPLES } from '@ukef/constants';

export class GetOdsCurrencyExchangeRateQueryDto {
  @ApiProperty({
    required: true,
    example: EXAMPLES.CURRENCIES.USD.ISO_CODE,
    description: 'Source currency for exchange rate - Use ISO 3 alpha currency code standard',
  })
  @IsISO4217CurrencyCode()
  readonly source: string;

  @ApiProperty({
    required: true,
    example: EXAMPLES.CURRENCIES.JPY.ISO_CODE,
    description: 'Target currency for exchange rate - Use ISO 3 alpha currency code standard',
  })
  @IsISO4217CurrencyCode()
  readonly target: string;

  @ApiProperty({
    required: false,
    example: EXAMPLES.DATE_END,
    description: 'The exchange rate date to retrieve. Optional - if omitted, defaults to now',
  })
  @IsDateString({ strict: true })
  @IsOptional()
  readonly exchangeRateDate?: string;
}
