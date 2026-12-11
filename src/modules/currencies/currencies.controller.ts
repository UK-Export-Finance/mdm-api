import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { CurrenciesService } from './currencies.service';
import { CurrencyDto } from './dto';
import { CurrencyEntity } from './entities/currency.entity';

@ApiTags('currencies')
@Controller('currencies')
export class CurrenciesController {
  constructor(private readonly currenciesService: CurrenciesService) {}

  @Get()
  @ApiOperation({
    summary: 'Get all currencies',
  })
  @ApiResponse({
    status: 200,
    description: 'All currencies',
    type: [CurrencyEntity],
  })
  findAll(): Promise<CurrencyEntity[]> {
    return this.currenciesService.findAll();
  }

  @Get(':isoCode')
  @ApiOperation({
    summary: 'Get a currency details from ISO code',
  })
  @ApiResponse({
    status: 200,
    description: 'Currency details from ISO code',
    type: [CurrencyEntity],
  })
  findOne(@Param() param: CurrencyDto): Promise<CurrencyEntity[]> {
    return this.currenciesService.findOne(param.isoCode);
  }
}
