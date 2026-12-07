import { HttpStatus } from '@nestjs/common';
import { AppConfig } from '@ukef/config/app.config';
import { Api } from '@ukef-test/support/api';

const {
  domOdsVersioning: { prefixAndVersion },
} = AppConfig();

describe('/ods - interest rates', () => {
  let api: Api;

  beforeAll(async () => {
    api = await Api.create();
  });

  afterAll(async () => {
    await api.destroy();
  });

  const url = `/api/${prefixAndVersion}/ods/interest-rates`;

  it(`should return ${HttpStatus.OK} with interest rates`, async () => {
    // Act
    const { status, body } = await api.get(url);

    // Assert
    expect(status).toBe(HttpStatus.OK);

    const expected = expect.arrayContaining([
      expect.objectContaining({
        rateId: expect.any(String),
        rateCategory: expect.any(String),
        rateSubCategory: expect.any(String),
        rateTerm: expect.any(String),
        currencyIsoCode: expect.any(String),
        interestRate: expect.any(Number),
        bukKey: expect.any(String),
        effectiveFrom: expect.any(String),
        effectiveTo: expect.any(String),
        createdAt: expect.any(String),
        lastUpdated: expect.any(String),
      }),
    ]);

    expect(body).toEqual(expected);
  });
});
