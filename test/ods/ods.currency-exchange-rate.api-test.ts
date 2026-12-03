import { jest } from '@jest/globals';
import { HttpStatus } from '@nestjs/common';
import { AppConfig } from '@ukef/config/app.config';
import { EXAMPLES, STORED_PROCEDURE } from '@ukef/constants';
import { OdsStoredProcedureService } from '@ukef/modules/ods/ods-stored-procedure.service';
import { Api } from '@ukef-test/support/api';

const {
  domOdsVersioning: { prefixAndVersion },
} = AppConfig();

describe('/ods - currency exchange rate', () => {
  let api: Api;

  beforeAll(async () => {
    api = await Api.create();
  });

  afterAll(async () => {
    await api.destroy();
  });

  const baseUrl = `/api/${prefixAndVersion}/ods/currencies/exchange`;

  it(`should return ${HttpStatus.OK} with a currency exchange rate when source, target and exchangeRateDate are provided`, async () => {
    // Arrange
    const url = `${baseUrl}?source=GBP&target=USD&exchangeRateDate=${EXAMPLES.DATE_END}`;

    // Act
    const { status, body } = await api.get(url);

    // Assert
    expect(status).toBe(HttpStatus.OK);

    const expected = expect.arrayContaining([
      expect.objectContaining({
        id: expect.any(String),
        sourceCurrencyId: expect.any(String),
        targetCurrencyId: expect.any(String),
        currencyPair: expect.any(String),
        bidPrice: expect.any(Number),
        askPrice: expect.any(Number),
        lastPrice: expect.any(Number),
        midPrice: expect.any(Number),
        createdAt: expect.any(String),
        lastUpdated: expect.any(String),
        effectiveFrom: expect.any(String),
        effectiveTo: expect.any(String),
      }),
    ]);

    expect(body).toEqual(expected);
  });

  describe('when no exchange rate is found for the source/target currency pair', () => {
    it(`should return ${HttpStatus.OK} with an empty array`, async () => {
      // Arrange
      // XTS is a valid ISO 4217 code reserved for testing purposes - it has no exchange rate data in ODS.
      const url = `${baseUrl}?source=GBP&target=XTS&exchangeRateDate=${EXAMPLES.DATE_END}`;

      // Act
      const { status, body } = await api.get(url);

      // Assert
      expect(status).toBe(HttpStatus.OK);
      expect(body).toEqual([]);
    });
  });

  describe('when ODS reports a zero result count (stubbed)', () => {
    /**
     * ODS is called directly over the mssql/TDS protocol (not HTTP), so `nock` cannot intercept it.
     * Instead, the ODS stored procedure call is stubbed directly so this can be tested deterministically
     * for any valid currency pair, rather than relying on a currency pair that happens to have no live data.
     */
    afterEach(() => {
      jest.restoreAllMocks();
    });

    it(`should return ${HttpStatus.OK} with an empty array when the stored procedure reports a zero result count`, async () => {
      // Arrange
      jest.spyOn(OdsStoredProcedureService.prototype, 'call').mockResolvedValue(
        JSON.stringify({
          message: STORED_PROCEDURE.SUCCESS,
          status: STORED_PROCEDURE.SUCCESS,
          total_result_count: 0,
        }),
      );

      const url = `${baseUrl}?source=GBP&target=USD&exchangeRateDate=${EXAMPLES.DATE_END}`;

      // Act
      const { status, body } = await api.get(url);

      // Assert
      expect(status).toBe(HttpStatus.OK);
      expect(body).toEqual([]);
    });
  });

  describe('when exchangeRateDate is NOT provided', () => {
    it(`should default to now and return ${HttpStatus.OK} with a currency exchange rate`, async () => {
      // Arrange
      const url = `${baseUrl}?source=GBP&target=USD`;

      // Act
      const { status, body } = await api.get(url);

      // Assert
      expect(status).toBe(HttpStatus.OK);

      const expected = expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(String),
          sourceCurrencyId: expect.any(String),
          targetCurrencyId: expect.any(String),
          currencyPair: expect.any(String),
          bidPrice: expect.any(Number),
          askPrice: expect.any(Number),
          lastPrice: expect.any(Number),
          midPrice: expect.any(Number),
          createdAt: expect.any(String),
          lastUpdated: expect.any(String),
          effectiveFrom: expect.any(String),
          effectiveTo: expect.any(String),
        }),
      ]);

      expect(body).toEqual(expected);
    });
  });

  it(`should return ${HttpStatus.BAD_REQUEST} when source and target are both missing`, async () => {
    // Act
    const { status, body } = await api.get(baseUrl);

    // Assert
    expect(status).toBe(HttpStatus.BAD_REQUEST);
    expect(body).toEqual({
      statusCode: HttpStatus.BAD_REQUEST,
      message: ['source must be a valid ISO4217 currency code', 'target must be a valid ISO4217 currency code'],
      error: 'Bad Request',
    });
  });

  it(`should return ${HttpStatus.BAD_REQUEST} when source is missing`, async () => {
    // Arrange
    const url = `${baseUrl}?target=USD&exchangeRateDate=${EXAMPLES.DATE_END}`;

    // Act
    const { status, body } = await api.get(url);

    // Assert
    expect(status).toBe(HttpStatus.BAD_REQUEST);
    expect(body).toEqual({
      statusCode: HttpStatus.BAD_REQUEST,
      message: ['source must be a valid ISO4217 currency code'],
      error: 'Bad Request',
    });
  });

  it(`should return ${HttpStatus.BAD_REQUEST} when target is missing`, async () => {
    // Arrange
    const url = `${baseUrl}?source=GBP&exchangeRateDate=${EXAMPLES.DATE_END}`;

    // Act
    const { status, body } = await api.get(url);

    // Assert
    expect(status).toBe(HttpStatus.BAD_REQUEST);
    expect(body).toEqual({
      statusCode: HttpStatus.BAD_REQUEST,
      message: ['target must be a valid ISO4217 currency code'],
      error: 'Bad Request',
    });
  });

  it(`should return ${HttpStatus.BAD_REQUEST} when source is not a valid ISO 4217 currency code`, async () => {
    // Arrange
    const url = `${baseUrl}?source=INVALID&target=USD&exchangeRateDate=${EXAMPLES.DATE_END}`;

    // Act
    const { status, body } = await api.get(url);

    // Assert
    expect(status).toBe(HttpStatus.BAD_REQUEST);
    expect(body).toEqual({
      statusCode: HttpStatus.BAD_REQUEST,
      message: ['source must be a valid ISO4217 currency code'],
      error: 'Bad Request',
    });
  });

  it(`should return ${HttpStatus.BAD_REQUEST} when target is not a valid ISO 4217 currency code`, async () => {
    // Arrange
    const url = `${baseUrl}?source=GBP&target=INVALID&exchangeRateDate=${EXAMPLES.DATE_END}`;

    // Act
    const { status, body } = await api.get(url);

    // Assert
    expect(status).toBe(HttpStatus.BAD_REQUEST);
    expect(body).toEqual({
      statusCode: HttpStatus.BAD_REQUEST,
      message: ['target must be a valid ISO4217 currency code'],
      error: 'Bad Request',
    });
  });

  it(`should return ${HttpStatus.BAD_REQUEST} when exchangeRateDate is not a valid date string`, async () => {
    // Arrange
    const url = `${baseUrl}?source=GBP&target=USD&exchangeRateDate=not-a-date`;

    // Act
    const { status, body } = await api.get(url);

    // Assert
    expect(status).toBe(HttpStatus.BAD_REQUEST);
    expect(body).toEqual({
      statusCode: HttpStatus.BAD_REQUEST,
      message: ['exchangeRateDate must be a valid ISO 8601 date string'],
      error: 'Bad Request',
    });
  });
});
