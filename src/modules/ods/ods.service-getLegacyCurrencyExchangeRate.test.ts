import { jest } from '@jest/globals';
import { InternalServerErrorException } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { DataSource, QueryRunner } from 'typeorm';
import { EXAMPLES, STORED_PROCEDURE } from '@ukef/constants';
import { mapCurrencyExchangeRates } from '@ukef/helpers';

import { ODS_ENTITIES, OdsStoredProcedureInput } from './dto/ods-payloads.dto';
import { OdsService } from './ods.service';
import { OdsStoredProcedureService } from './ods-stored-procedure.service';

describe('OdsService - getLegacyCurrencyExchangeRate', () => {
  let service: OdsService;
  let odsStoredProcedureService: OdsStoredProcedureService;
  let mockQueryRunner: jest.Mocked<QueryRunner>;
  let mockDataSource: jest.Mocked<DataSource>;
  const mockLogger = new PinoLogger({});

  const mockCurrencyExchangeRate = EXAMPLES.ODS.LEGACY_CURRENCY_EXCHANGE_RATE;

  const mockSource = 'USD';
  const mockTarget = 'GBP';
  const mockExchangeRateDate = EXAMPLES.DATE_END;

  beforeEach(() => {
    mockQueryRunner = {
      query: jest.fn<QueryRunner['query']>(),
      release: jest.fn<QueryRunner['release']>(),
    } as unknown as jest.Mocked<QueryRunner>;

    mockDataSource = {
      createQueryRunner: jest.fn<DataSource['createQueryRunner']>().mockReturnValue(mockQueryRunner),
    } as unknown as jest.Mocked<DataSource>;

    odsStoredProcedureService = new OdsStoredProcedureService(mockDataSource);
    service = new OdsService(odsStoredProcedureService, mockLogger);
  });

  const mockStoredProcedureOutput = `{
    "message": "${STORED_PROCEDURE.SUCCESS}",
    "status": "${STORED_PROCEDURE.SUCCESS}",
    "total_result_count": 1,
    "results": [
      {
        "EXCHANGE_RATE_ID": "${mockCurrencyExchangeRate.EXCHANGE_RATE_ID}",
        "SOURCE_CURRENCY_ID": "${mockCurrencyExchangeRate.SOURCE_CURRENCY_ID}",
        "TARGET_CURRENCY_ID": "${mockCurrencyExchangeRate.TARGET_CURRENCY_ID}",
        "SOURCE_TARGET_CURRENCY_PAIR": "${mockCurrencyExchangeRate.SOURCE_TARGET_CURRENCY_PAIR}",
        "PX_BID_PRICE": ${mockCurrencyExchangeRate.PX_BID_PRICE},
        "PX_ASK_PRICE": ${mockCurrencyExchangeRate.PX_ASK_PRICE},
        "PX_LAST_PRICE": ${mockCurrencyExchangeRate.PX_LAST_PRICE},
        "PX_MID_PRICE": ${mockCurrencyExchangeRate.PX_MID_PRICE},
        "DATE_CREATED_DATETIME": "${mockCurrencyExchangeRate.DATE_CREATED_DATETIME}",
        "DATE_LAST_UPDATED_DATETIME": "${mockCurrencyExchangeRate.DATE_LAST_UPDATED_DATETIME}",
        "EFFECTIVE_FROM_DATETIME": "${mockCurrencyExchangeRate.EFFECTIVE_FROM_DATETIME}",
        "EFFECTIVE_TO_DATETIME": "${mockCurrencyExchangeRate.EFFECTIVE_TO_DATETIME}"
      }
    ]
  }`;

  beforeEach(() => {
    jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(mockStoredProcedureOutput);
  });

  it('should call odsStoredProcedureService.call', async () => {
    // Act
    await service.getLegacyCurrencyExchangeRate(mockSource, mockTarget, mockExchangeRateDate);

    // Assert
    const expectedStoredProcedureInput: OdsStoredProcedureInput = odsStoredProcedureService.createInput({
      entityToQuery: ODS_ENTITIES.LEGACY_CURRENCY_EXCHANGE_RATE,
      queryParameters: {
        source_currency_iso_code: mockSource,
        target_currency_iso_code: mockTarget,
        currency_exchange_rate_datetime: mockExchangeRateDate,
      },
    });

    expect(odsStoredProcedureService.call).toHaveBeenCalledTimes(1);
    expect(odsStoredProcedureService.call).toHaveBeenCalledWith(expectedStoredProcedureInput);
  });

  describe('when exchangeRateDate is NOT provided', () => {
    const mockNow = new Date('2026-12-03T09:42:56.848Z');

    beforeEach(() => {
      jest.useFakeTimers().setSystemTime(mockNow);
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should call odsStoredProcedureService.call with the current date/time', async () => {
      // Act
      await service.getLegacyCurrencyExchangeRate(mockSource, mockTarget);

      // Assert
      const expectedStoredProcedureInput: OdsStoredProcedureInput = odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.LEGACY_CURRENCY_EXCHANGE_RATE,
        queryParameters: {
          source_currency_iso_code: mockSource,
          target_currency_iso_code: mockTarget,
          currency_exchange_rate_datetime: mockNow.toISOString(),
        },
      });

      expect(odsStoredProcedureService.call).toHaveBeenCalledTimes(1);
      expect(odsStoredProcedureService.call).toHaveBeenCalledWith(expectedStoredProcedureInput);
    });
  });

  it('should return mapped currency exchange rates', async () => {
    // Act
    const result = await service.getLegacyCurrencyExchangeRate(mockSource, mockTarget, mockExchangeRateDate);

    // Assert
    const jsonResults = JSON.parse(mockStoredProcedureOutput).results;

    const expected = mapCurrencyExchangeRates(jsonResults);

    expect(result).toEqual(expected);
  });

  it('should return an empty array when the stored procedure reports a zero result count', async () => {
    // Arrange
    const noResultsOutput = `{
      "message": "${STORED_PROCEDURE.SUCCESS}",
      "status": "${STORED_PROCEDURE.SUCCESS}",
      "total_result_count": 0
    }`;

    jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(noResultsOutput);

    // Act
    const result = await service.getLegacyCurrencyExchangeRate(mockSource, mockTarget, mockExchangeRateDate);

    // Assert
    expect(result).toEqual([]);
  });

  describe('when the stored procedure reports a positive result count but results are missing', () => {
    it('should throw an error rather than silently returning an empty array', async () => {
      // Arrange
      const inconsistentOutput = `{
        "message": "${STORED_PROCEDURE.SUCCESS}",
        "status": "${STORED_PROCEDURE.SUCCESS}",
        "total_result_count": 1
      }`;

      jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(inconsistentOutput);

      // Act & Assert
      const promise = service.getLegacyCurrencyExchangeRate(mockSource, mockTarget, mockExchangeRateDate);

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);

      await expect(promise).rejects.toThrow(`Error getting legacy currency exchange rate for ${mockSource}-${mockTarget} on ${mockExchangeRateDate} from ODS`);
    });
  });

  describe(`when the response from ODS does not have status as ${STORED_PROCEDURE.SUCCESS}`, () => {
    it('should throw an error', async () => {
      // Arrange
      const invalidOutput = `{ "status": "NOT ${STORED_PROCEDURE.SUCCESS}" }`;

      jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(invalidOutput);

      // Act & Assert
      const promise = service.getLegacyCurrencyExchangeRate(mockSource, mockTarget, mockExchangeRateDate);

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);

      await expect(promise).rejects.toThrow(`Error getting legacy currency exchange rate for ${mockSource}-${mockTarget} on ${mockExchangeRateDate} from ODS`);
    });
  });

  describe('when call throws an error', () => {
    it('should throw an error', async () => {
      // Arrange
      jest.spyOn(odsStoredProcedureService, 'call').mockRejectedValue('Mock ODS error');

      // Act & Assert
      const promise = service.getLegacyCurrencyExchangeRate(mockSource, mockTarget, mockExchangeRateDate);

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);

      await expect(promise).rejects.toThrow(`Error getting legacy currency exchange rate for ${mockSource}-${mockTarget} on ${mockExchangeRateDate} from ODS`);
    });
  });
});
