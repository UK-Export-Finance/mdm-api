import { HttpStatus } from '@nestjs/common';
import { AppConfig } from '@ukef/config/app.config';
import { Api } from '@ukef-test/support/api';

const {
  domOdsVersioning: { prefixAndVersion },
} = AppConfig();

describe('/ods - yield rates', () => {
  let api: Api;

  beforeAll(async () => {
    api = await Api.create();
  });

  afterAll(async () => {
    await api.destroy();
  });

  const url = `/api/${prefixAndVersion}/ods/yield-rates`;

  it(`should return ${HttpStatus.OK} with yield rates`, async () => {
    // Act
    const { status, body } = await api.get(url);

    // Assert
    expect(status).toBe(HttpStatus.OK);

    const expected = expect.arrayContaining([
      expect.objectContaining({
        id: expect.any(String),
        shortName: expect.any(String),
        bidPrice: expect.any(Number),
        askPrice: expect.any(Number),
        lastPrice: expect.any(Number),
        sourceErrorCode: expect.any(Number),
        sourceUpdateTimestamp: expect.any(String),
        yieldIndex: expect.any(String),
        effectiveFrom: expect.any(String),
        effectiveTo: expect.any(String),
        createdAt: expect.any(String),
        lastUpdated: expect.any(String),
      }),
    ]);

    expect(body).toEqual(expected);
  });
});
