import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsISO4217CurrencyCode } from 'class-validator';
import { EXAMPLES } from '@ukef/constants';

export class GetOdsCurrencyExchangeRateQueryDto {
  @ApiProperty({
    example: EXAMPLES.CURRENCIES.USD.ISO_CODE,
    description: 'Source currency for exchange rate - Use ISO 3 alpha currency code standard',
  })
  @IsISO4217CurrencyCode()
  readonly source: string;

  @ApiProperty({
    example: EXAMPLES.CURRENCIES.JPY.ISO_CODE,
    description: 'Target currency for exchange rate - Use ISO 3 alpha currency code standard',
  })
  @IsISO4217CurrencyCode()
  readonly target: string;

  @ApiProperty({
    example: EXAMPLES.DATE_END,
    description: 'The exchange rate date to retrieve. Mandatory - the ODS stored procedure does not support an undated/active lookup',
  })
  @IsDateString({ strict: true })
  readonly exchangeRateDate: string;
}
