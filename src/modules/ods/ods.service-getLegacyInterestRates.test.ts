import { jest } from '@jest/globals';
import { InternalServerErrorException } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { DataSource, QueryRunner } from 'typeorm';
import { DATE, EXAMPLES, STORED_PROCEDURE } from '@ukef/constants';
import { mapInterestRates } from '@ukef/helpers';

import { ODS_ENTITIES, OdsStoredProcedureInput } from './dto/ods-payloads.dto';
import { OdsService } from './ods.service';
import { OdsStoredProcedureService } from './ods-stored-procedure.service';

describe('OdsService - getLegacyInterestRates', () => {
  let service: OdsService;
  let odsStoredProcedureService: OdsStoredProcedureService;
  let mockQueryRunner: jest.Mocked<QueryRunner>;
  let mockDataSource: jest.Mocked<DataSource>;
  const mockLogger = new PinoLogger({});

  const mockInterestRate = EXAMPLES.ODS.LEGACY_INTEREST_RATE;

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
        "INT_RATE_ID": "${mockInterestRate.INT_RATE_ID}",
        "INT_RATE_CATEGORY": "${mockInterestRate.INT_RATE_CATEGORY}",
        "INT_RATE_SUB_CATEGORY": "${mockInterestRate.INT_RATE_SUB_CATEGORY}",
        "INT_RATE_TERM_MONTHS": ${mockInterestRate.INT_RATE_TERM_MONTHS},
        "SOURCE_INT_RATE_TERM": "${mockInterestRate.SOURCE_INT_RATE_TERM}",
        "CURRENCY_ISO_CODE": "${mockInterestRate.CURRENCY_ISO_CODE}",
        "INTEREST_RATE": ${mockInterestRate.INTEREST_RATE},
        "BUK_KEY": "${mockInterestRate.BUK_KEY}",
        "EFFECTIVE_FROM_DATETIME": "${mockInterestRate.EFFECTIVE_FROM_DATETIME}",
        "EFFECTIVE_TO_DATETIME": "${mockInterestRate.EFFECTIVE_TO_DATETIME}",
        "DATE_CREATED_DATETIME": "${mockInterestRate.DATE_CREATED_DATETIME}",
        "DATE_LAST_UPDATED_DATETIME": "${mockInterestRate.DATE_LAST_UPDATED_DATETIME}"
      }
    ]
  }`;

  beforeEach(() => {
    jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(mockStoredProcedureOutput);
  });

  it('should call odsStoredProcedureService.call', async () => {
    // Act
    await service.getLegacyInterestRates();

    // Assert
    const expectedStoredProcedureInput: OdsStoredProcedureInput = odsStoredProcedureService.createInput({
      entityToQuery: ODS_ENTITIES.LEGACY_INTEREST_RATE,
      queryParameters: {
        interest_rate_datetime: DATE.MAXIMUM_LIMIT,
      },
    });

    expect(odsStoredProcedureService.call).toHaveBeenCalledTimes(1);
    expect(odsStoredProcedureService.call).toHaveBeenCalledWith(expectedStoredProcedureInput);
  });

  it('should return mapped interest rates', async () => {
    // Act
    const result = await service.getLegacyInterestRates();

    // Assert
    const jsonResults = JSON.parse(mockStoredProcedureOutput).results;

    const expected = mapInterestRates(jsonResults);

    expect(result).toEqual(expected);
  });

  it('should return an empty array when the stored procedure returns no results', async () => {
    // Arrange
    const noResultsOutput = `{
      "message": "${STORED_PROCEDURE.SUCCESS}",
      "status": "${STORED_PROCEDURE.SUCCESS}",
      "total_result_count": 0
    }`;

    jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(noResultsOutput);

    // Act
    const result = await service.getLegacyInterestRates();

    // Assert
    expect(result).toEqual([]);
  });

  describe(`when the response from ODS does not have status as ${STORED_PROCEDURE.SUCCESS}`, () => {
    it('should throw an error', async () => {
      // Arrange
      const invalidOutput = `{ "status": "NOT ${STORED_PROCEDURE.SUCCESS}" }`;

      jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(invalidOutput);

      // Act & Assert
      const promise = service.getLegacyInterestRates();

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);

      await expect(promise).rejects.toThrow('Error getting legacy interest rates from ODS');
    });
  });

  describe('when call throws an error', () => {
    it('should throw an error', async () => {
      // Arrange
      jest.spyOn(odsStoredProcedureService, 'call').mockRejectedValue('Mock ODS error');

      // Act & Assert
      const promise = service.getLegacyInterestRates();

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);

      await expect(promise).rejects.toThrow('Error getting legacy interest rates from ODS');
    });
  });
});
