import { jest } from '@jest/globals';
import { InternalServerErrorException } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { DataSource, QueryRunner } from 'typeorm';
import { DATE, EXAMPLES, STORED_PROCEDURE } from '@ukef/constants';
import { mapYieldRates } from '@ukef/helpers';

import { ODS_ENTITIES, OdsStoredProcedureInput } from './dto/ods-payloads.dto';
import { OdsService } from './ods.service';
import { OdsStoredProcedureService } from './ods-stored-procedure.service';

describe('OdsService - getLegacyYieldRates', () => {
  let service: OdsService;
  let odsStoredProcedureService: OdsStoredProcedureService;
  let mockQueryRunner: jest.Mocked<QueryRunner>;
  let mockDataSource: jest.Mocked<DataSource>;
  const mockLogger = new PinoLogger({});

  const mockYieldRate = EXAMPLES.ODS.LEGACY_YIELD_RATE;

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
        "YIELD_ID": "${mockYieldRate.YIELD_ID}",
        "YIELD_RATE_SHORT_NAME": "${mockYieldRate.YIELD_RATE_SHORT_NAME}",
        "PX_BID_PRICE": ${mockYieldRate.PX_BID_PRICE},
        "PX_ASK_PRICE": ${mockYieldRate.PX_ASK_PRICE},
        "PX_LAST_PRICE": ${mockYieldRate.PX_LAST_PRICE},
        "FUTURE_MONTH_YEAR": ${JSON.stringify(mockYieldRate.FUTURE_MONTH_YEAR)},
        "SOURCE_ERROR_CODE": ${mockYieldRate.SOURCE_ERROR_CODE},
        "SOURCE_UPDATE_TIMESTAMP": "${mockYieldRate.SOURCE_UPDATE_TIMESTAMP}",
        "YIELD_INDEX": "${mockYieldRate.YIELD_INDEX}",
        "DATE_CREATE_DATETIME": "${mockYieldRate.DATE_CREATE_DATETIME}",
        "DATE_LAST_UPDATED_DATETIME": "${mockYieldRate.DATE_LAST_UPDATED_DATETIME}",
        "EFFECTIVE_TO_DATETIME": "${mockYieldRate.EFFECTIVE_TO_DATETIME}",
        "EFFECTIVE_FROM_DATETIME": "${mockYieldRate.EFFECTIVE_FROM_DATETIME}"
      }
    ]
  }`;

  beforeEach(() => {
    jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(mockStoredProcedureOutput);
  });

  it('should call odsStoredProcedureService.call', async () => {
    // Act
    await service.getLegacyYieldRates();

    // Assert
    const expectedStoredProcedureInput: OdsStoredProcedureInput = odsStoredProcedureService.createInput({
      entityToQuery: ODS_ENTITIES.LEGACY_YIELD_RATE,
      queryParameters: {
        yield_rate_datetime: DATE.MAXIMUM_LIMIT,
      },
    });

    expect(odsStoredProcedureService.call).toHaveBeenCalledTimes(1);
    expect(odsStoredProcedureService.call).toHaveBeenCalledWith(expectedStoredProcedureInput);
  });

  it('should return mapped yield rates', async () => {
    // Act
    const result = await service.getLegacyYieldRates();

    // Assert
    const jsonResults = JSON.parse(mockStoredProcedureOutput).results;

    const expected = mapYieldRates(jsonResults);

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
    const result = await service.getLegacyYieldRates();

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
      const promise = service.getLegacyYieldRates();

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);

      await expect(promise).rejects.toThrow('Error getting legacy yield rates from ODS');
    });
  });

  describe(`when the response from ODS does not have status as ${STORED_PROCEDURE.SUCCESS}`, () => {
    it('should throw an error', async () => {
      // Arrange
      const invalidOutput = `{ "status": "NOT ${STORED_PROCEDURE.SUCCESS}" }`;

      jest.spyOn(odsStoredProcedureService, 'call').mockResolvedValue(invalidOutput);

      // Act & Assert
      const promise = service.getLegacyYieldRates();

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);

      await expect(promise).rejects.toThrow('Error getting legacy yield rates from ODS');
    });
  });

  describe('when call throws an error', () => {
    it('should throw an error', async () => {
      // Arrange
      jest.spyOn(odsStoredProcedureService, 'call').mockRejectedValue('Mock ODS error');

      // Act & Assert
      const promise = service.getLegacyYieldRates();

      await expect(promise).rejects.toBeInstanceOf(InternalServerErrorException);

      await expect(promise).rejects.toThrow('Error getting legacy yield rates from ODS');
    });
  });
});
