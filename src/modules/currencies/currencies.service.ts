import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PinoLogger } from 'nestjs-pino';
import { Equal, Repository } from 'typeorm';
import { DATABASE_NAME, DATE } from '@ukef/constants';

import { CurrencyEntity } from './entities/currency.entity';

@Injectable()
export class CurrenciesService {
  constructor(
    @InjectRepository(CurrencyEntity, DATABASE_NAME.MDM)
    private readonly currency: Repository<CurrencyEntity>,
    private readonly logger: PinoLogger,
  ) {}

  /**
   * Find all currencies
   *
   * @returns {Promise<CurrencyEntity[]>}
   */
  async findAll(): Promise<CurrencyEntity[]> {
    try {
      const result = await this.currency.find({ order: { id: 'ASC' } });
      return result;
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException();
    }
  }

  /**
   * Find a single currency
   *
   * @param {string} isoCode - The currency ISO code
   * @returns {Promise<CurrencyEntity>}
   */
  async findOne(isoCode: string): Promise<CurrencyEntity[]> {
    try {
      const results = await this.currency.find({
        where: { effectiveTo: Equal(new Date(DATE.MAXIMUM_LIMIT)), isoCode },
        order: { id: 'ASC' },
      });

      if (!results.length) {
        throw new NotFoundException('No results found');
      }

      return results;
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.logger.warn(error);
        throw error;
      } else {
        this.logger.error(error);
        throw new InternalServerErrorException();
      }
    }
  }
}
