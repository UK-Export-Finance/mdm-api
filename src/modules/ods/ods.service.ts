import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { COMPANIES, DATE, STORED_PROCEDURE } from '@ukef/constants';
import {
  isStoredProcedureResultEmpty,
  mapBusinessCentre,
  mapBusinessCentres,
  mapCurrencyExchangeRates,
  mapFeeType,
  mapFeeTypes,
  mapIndustries,
  mapIndustry,
  mapIndustryCodes,
  mapInterestRates,
  mapYieldRates,
} from '@ukef/helpers';
import { mapDomCompoundingIndices } from '@ukef/helpers/map-dom-compounding-indices';
import { mapDomCurrencies } from '@ukef/helpers/map-dom-currencies';
import { mapDomInterestRateTickers } from '@ukef/helpers/map-dom-interest-rate-tickers';
import { mapDomInterestRates } from '@ukef/helpers/map-dom-interest-rates';

import { FindOdsBusinessCentreOdsResponse } from '@ukef/modules/dom/dto';
import { GetDomCompoundingIndexOdsResponseDto } from '@ukef/modules/dom/dto/get-dom-compounding-index-ods-response.dto';
import { GetDomCompoundingIndexResponseDto } from '@ukef/modules/dom/dto/get-dom-compounding-index-response.dto';
import { GetDomCurrencyOdsResponseDto } from '@ukef/modules/dom/dto/get-dom-currency-ods-response.dto';
import { GetDomCurrencyResponseDto } from '@ukef/modules/dom/dto/get-dom-currency-response.dto';
import { GetDomInterestRateOdsResponseDto } from '@ukef/modules/dom/dto/get-dom-interest-rate-ods-response.dto';
import { GetDomInterestRateResponseDto } from '@ukef/modules/dom/dto/get-dom-interest-rate-response.dto';
import { GetDomInterestRateTickersDomResponseDto } from '@ukef/modules/dom/dto/get-dom-interest-rate-tickers-dom-response.dto';
import { GetDomInterestRateTickersResponseDto } from '@ukef/modules/dom/dto/get-dom-interest-rate-tickers-response.dto';
import {
  GetFeeTypeOdsResponseDto,
  GetFeeTypeResponseDto,
  GetCurrencyExchangeRateOdsResponseDto,
  GetCurrencyExchangeRateResponseDto,
  GetIndustryOdsResponseDto,
  GetIndustryResponseDto,
  GetInterestRateOdsResponseDto,
  GetInterestRateResponseDto,
  GetOdsBusinessCentreOdsResponseNonWorkingDayResponse,
  GetOdsCustomerResponse,
  GetOdsDealResponse,
  GetSicCodeToUkefIndustryOdsResponseDto,
  GetSicCodeToUkefIndustryResponseDto,
  GetYieldRateOdsResponseDto,
  GetYieldRateResponseDto,
  ODS_ENTITIES,
  ODS_QUERY_PARAM_VALUES,
  OdsBusinessCentreOdsResponse,
  OdsStoredProcedureOutputBody,
} from './dto';
import { OdsStoredProcedureService } from './ods-stored-procedure.service';

@Injectable()
export class OdsService {
  constructor(
    private readonly odsStoredProcedureService: OdsStoredProcedureService,
    private readonly logger: PinoLogger,
  ) {}

  /**
   * Finds a customer in ODS based on the provided URN
   * @param {string} uniqueReferenceNumber The customer URN to search for
   *
   * @returns {Promise<GetOdsCustomerResponse>} The customer response
   * @throws {InternalServerErrorException} If there is an error trying to find a customer
   * @throws {NotFoundException} If no matching customer is found
   */
  async findCustomer(uniqueReferenceNumber: string): Promise<GetOdsCustomerResponse> {
    try {
      this.logger.info('Finding customer %s in ODS', uniqueReferenceNumber);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.CUSTOMER,
        queryPageSize: 1,
        queryParameters: { customer_party_unique_reference_number: uniqueReferenceNumber },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error finding customer %s from ODS stored procedure, output %o', uniqueReferenceNumber, storedProcedureResult);

        throw new InternalServerErrorException(`Error finding customer ${uniqueReferenceNumber} from ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson)) {
        this.logger.error('No customer found %s in ODS', uniqueReferenceNumber);

        throw new NotFoundException(`No customer found ${uniqueReferenceNumber} in ODS`);
      }

      const urn = storedProcedureJson.results[0]?.customer_party_unique_reference_number;
      const name = storedProcedureJson.results[0]?.customer_name;

      return {
        urn,
        name,
      };
    } catch (error) {
      this.logger.error('Error finding customer %s in ODS %o', uniqueReferenceNumber, error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(`Error finding customer ${uniqueReferenceNumber} in ODS`);
    }
  }

  /**
   * Finds a deal in ODS based on provided deal ID
   * @param {string} id The deal ID to search for
   *
   * @returns {Promise<GetOdsDealResponse>} The deal response
   * @throws {InternalServerErrorException} If there is an error trying to find a deal
   * @throws {NotFoundException} If no matching deal is found
   */
  async findDeal(id: string): Promise<GetOdsDealResponse> {
    try {
      this.logger.info('Finding deal %s in ODS', id);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.DEAL,
        queryPageSize: 1,
        queryParameters: { deal_code: id },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error finding deal %s from ODS stored procedure, output %o', id, storedProcedureResult);

        throw new InternalServerErrorException(`Error finding deal ${id} from ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson)) {
        this.logger.error('No deal found %s in ODS', id);

        throw new NotFoundException(`No deal found ${id} in ODS`);
      }

      const dealId = storedProcedureJson.results[0]?.deal_code;
      const name = storedProcedureJson.results[0]?.deal_name;
      const description = storedProcedureJson.results[0]?.deal_type_description;

      return {
        dealId,
        name,
        description,
      };
    } catch (error) {
      this.logger.error('Error finding deal %s in ODS %o', id, error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(`Error finding deal ${id} in ODS`);
    }
  }

  /**
   * Get all Business centres from ODS
   * @returns {Promise<FindOdsBusinessCentreOdsResponse[]>} Mapped Business centres
   * @throws {InternalServerErrorException} If there is an error getting Business centres
   */
  async getBusinessCentres(): Promise<FindOdsBusinessCentreOdsResponse[]> {
    try {
      this.logger.info('Getting business centres from ODS');

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.BUSINESS_CENTRE,
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting business centres from ODS stored procedure, output %o', storedProcedureResult);

        throw new InternalServerErrorException('Error getting business centres from ODS stored procedure');
      }

      const businessCentres = storedProcedureJson.results as OdsBusinessCentreOdsResponse[];

      const mappedBusinessCentres = mapBusinessCentres(businessCentres);

      return mappedBusinessCentres;
    } catch (error) {
      this.logger.error('Error getting business centres %o', error);

      throw new InternalServerErrorException('Error getting business centres from ODS');
    }
  }

  /**
   * Find and map a business centre from ODS
   * @param {string} centreCode The business centre's code
   * @returns {Promise<FindOdsBusinessCentreOdsResponse>} Business centre
   * @throws {InternalServerErrorException} If there is an error finding a business centre
   */
  async findBusinessCentre(centreCode: string): Promise<FindOdsBusinessCentreOdsResponse> {
    try {
      this.logger.info('Finding business centre %s in ODS', centreCode);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.BUSINESS_CENTRE,
        queryPageSize: 1,
        queryParameters: {
          business_centre_code: centreCode,
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error finding business centre %s from ODS stored procedure, output %o', centreCode, storedProcedureResult);

        throw new InternalServerErrorException(`Error finding business centre ${centreCode} from ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson)) {
        this.logger.error('No business centre found %s in ODS', centreCode);

        throw new NotFoundException(`No business centre ${centreCode} found in ODS`);
      }

      const businessCentre = storedProcedureJson.results[0] as OdsBusinessCentreOdsResponse;

      const mappedBusinessCentre = mapBusinessCentre(businessCentre);

      return mappedBusinessCentre;
    } catch (error) {
      this.logger.error('Finding business centre %s in ODS %o', centreCode, error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(`Error finding business centre ${centreCode} in ODS`);
    }
  }

  /**
   * Find and map a business centre's non working days from ODS
   * @param {string} centreCode The business centre's code
   * @param {string} [startDate] Optional non working day start date filter (inclusive) in YYYY-MM-DD format
   * @param {string} [endDate] Optional non working day end date filter (inclusive) in YYYY-MM-DD format
   * @returns {Promise<GetOdsBusinessCentreOdsResponseNonWorkingDayResponse[]>} Business centre's non working days
   * @throws {InternalServerErrorException} If there is an error finding a business centre's non working days
   */
  async findBusinessCentreNonWorkingDays(
    centreCode: string,
    startDate?: string,
    endDate?: string,
  ): Promise<GetOdsBusinessCentreOdsResponseNonWorkingDayResponse[]> {
    try {
      this.logger.info('Finding business centre %s non working days in ODS', centreCode);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.BUSINESS_CENTRE_NON_WORKING_DAY,
        queryParameters: {
          business_centre_code: centreCode,
          ...(startDate ? { non_working_day_start_date: startDate } : {}),
          ...(endDate ? { non_working_day_end_date: endDate } : {}),
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error finding business centre %s non working days from ODS stored procedure, output %o', centreCode, storedProcedureResult);

        throw new InternalServerErrorException(`Error finding business centre ${centreCode} non working days from ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson)) {
        this.logger.error('No business centre %s non working days found in ODS', centreCode);

        throw new NotFoundException(`No business centre ${centreCode} non working days found in ODS`);
      }

      const nonWorkingDays = storedProcedureJson.results as GetOdsBusinessCentreOdsResponseNonWorkingDayResponse[];

      return nonWorkingDays;
    } catch (error) {
      this.logger.error('Finding business centre %s non working days in ODS %o', centreCode, error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(`Error finding business centre ${centreCode} non working days in ODS`);
    }
  }

  /**
   * Find a fee type by fee type code
   * @param {string} feeTypeCode: Fee type code
   * @returns {Promise<GetFeeTypeResponseDto>}
   * @throws {NotFoundException} If no fee type is found
   */
  async findFeeType(feeTypeCode: string): Promise<GetFeeTypeResponseDto> {
    try {
      this.logger.info('Finding fee type in ODS %s', feeTypeCode);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.CONFIGURATION_FEE,
        queryPageSize: 1,
        queryParameters: {
          feeType: feeTypeCode,
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error finding fee type %s from ODS stored procedure, output %o', feeTypeCode, storedProcedureResult);

        throw new Error(`Error finding fee type ${feeTypeCode} from ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson)) {
        this.logger.error('No fee type found %s in ODS', feeTypeCode);

        throw new NotFoundException(`No fee type ${feeTypeCode} found in ODS`);
      }

      const feeType = storedProcedureJson.results[0] as GetFeeTypeOdsResponseDto;

      return mapFeeType(feeType);
    } catch (error) {
      this.logger.error('Error finding fee type in ODS %s %o', feeTypeCode, error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(`Error finding fee type ${feeTypeCode} in ODS`, { cause: error });
    }
  }

  /**
   * Get all fee types from ODS
   * @returns {Promise<GetFeeTypeResponseDto[]>} Fee types
   * @throws {InternalServerErrorException} If there is an error getting fee types from ODS
   */
  async getFeeTypes(): Promise<GetFeeTypeResponseDto[]> {
    try {
      this.logger.info('Getting fee types from ODS');

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.CONFIGURATION_FEE,
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting fee types from ODS stored procedure, output %o', storedProcedureResult);

        throw new InternalServerErrorException('Error getting fee types from ODS stored procedure');
      }

      const feeTypes = storedProcedureJson.results as GetFeeTypeOdsResponseDto[];

      const mappedFeeTypes = mapFeeTypes(feeTypes);

      return mappedFeeTypes;
    } catch (error) {
      this.logger.error('Error getting fee types from ODS %o', error);

      throw new InternalServerErrorException('Error getting fee types from ODS');
    }
  }

  /**
   * Find a UKEF industry by industry code
   * @param {string} industryCode: UKEF industry code
   * @returns {Promise<GetIndustryResponseDto>}
   * @throws {NotFoundException} If no UKEF industry is found
   */
  async findUkefIndustry(industryCode: string): Promise<GetIndustryResponseDto> {
    try {
      this.logger.info('Finding UKEF industry in ODS %s', industryCode);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.INDUSTRY,
        queryPageSize: 1,
        queryParameters: {
          industry_category: ODS_QUERY_PARAM_VALUES.UKEF,
          industry_code: industryCode,
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error finding UKEF industry %s from ODS stored procedure, output %o', industryCode, storedProcedureResult);

        throw new Error(`Error finding UKEF industry ${industryCode} from ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson)) {
        this.logger.error('No UKEF industry found %s in ODS', industryCode);

        throw new NotFoundException(`No UKEF industry ${industryCode} found in ODS`);
      }

      const industry = storedProcedureJson.results[0] as GetIndustryOdsResponseDto;

      return mapIndustry(industry);
    } catch (error) {
      this.logger.error('Error finding UKEF industry in ODS %s %o', industryCode, error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(`Error finding UKEF industry ${industryCode} in ODS`, { cause: error });
    }
  }

  /**
   * Get all UKEF industries from ODS
   * @returns {Promise<GetIndustryResponseDto[]>} Mapped UKEF industries
   * @throws {InternalServerErrorException} If there is an error getting UKEF industries
   */
  async getUkefIndustries(): Promise<GetIndustryResponseDto[]> {
    try {
      this.logger.info('Getting UKEF industries from ODS');

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.INDUSTRY,
        queryParameters: {
          industry_category: ODS_QUERY_PARAM_VALUES.UKEF,
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting UKEF industries from ODS stored procedure, output %o', storedProcedureResult);

        throw new InternalServerErrorException('Error getting UKEF industries from ODS stored procedure');
      }

      const industries = storedProcedureJson.results as GetIndustryOdsResponseDto[];

      const mappedIndustries = mapIndustries(industries);

      return mappedIndustries;
    } catch (error) {
      this.logger.error('Error getting UKEF industries %o', error);

      throw new InternalServerErrorException('Error getting UKEF industries from ODS');
    }
  }

  /**
   * Get all UKEF industries codes from ODS
   * @returns {Promise<string[]>} UKEF industry codes
   * @throws {InternalServerErrorException} If there is an error getting UKEF industry codes
   */
  async getUkefIndustryCodes(): Promise<string[]> {
    try {
      this.logger.info('Getting UKEF industry codes from ODS');

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.INDUSTRY,
        queryParameters: {
          industry_category: ODS_QUERY_PARAM_VALUES.UKEF,
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting UKEF industry codes from ODS stored procedure, output %o', storedProcedureResult);

        throw new InternalServerErrorException('Error getting UKEF industry codes from ODS stored procedure');
      }

      const industries = storedProcedureJson.results as GetIndustryOdsResponseDto[];

      const industryCodes = mapIndustryCodes(industries);

      return industryCodes;
    } catch (error) {
      this.logger.error('Error getting UKEF industry codes from ODS %o', error);

      throw new InternalServerErrorException('Error getting UKEF industry codes from ODS');
    }
  }

  /**
   * Find a UKEF industry code by Companies House industry code
   * @param {string} industryCode: Companies House industry code
   * @returns {Promise<GetSicCodeToUkefIndustryResponseDto>} The mapped UKEF industry code
   * @throws {NotFoundException} If no UKEF industry code is found
   */
  async findUkefIndustryCodeByCompaniesHouseCode(industryCode: string): Promise<GetSicCodeToUkefIndustryResponseDto> {
    try {
      this.logger.info('Finding UKEF industry code by Companies House industry code %s in ODS', industryCode);

      let queryParameters = {};

      if (industryCode.length === COMPANIES.INDUSTRY_CODE.MODERN_LENGTH) {
        queryParameters = {
          sic_industry_code: industryCode,
        };
      } else {
        queryParameters = {
          sic_section_code: industryCode,
        };
      }

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.SIC_CODE_TO_UKEF_INDUSTRY,
        queryPageSize: 1,
        queryParameters,
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error(
          'Error finding UKEF industry code by Companies House industry code %s in ODS stored procedure, output %o',
          industryCode,
          storedProcedureResult,
        );

        throw new Error(`Error finding UKEF industry code by Companies House industry code ${industryCode} in ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson)) {
        this.logger.error('No UKEF industry by Companies House industry code %s found in ODS', industryCode);

        throw new NotFoundException(`No UKEF industry by Companies House industry code ${industryCode} found in ODS`);
      }

      const industry = storedProcedureJson.results[0] as GetSicCodeToUkefIndustryOdsResponseDto;

      return {
        ukefIndustryCode: industry.ukef_industry_code,
      };
    } catch (error) {
      this.logger.error('Error finding UKEF industry code by Companies House industry code %s in ODS %o', industryCode, error);

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(`Error finding UKEF industry code by Companies House industry code ${industryCode} in ODS`, { cause: error });
    }
  }

  /**
   * Get all interest rate tickers from ODS
   * @returns {Promise<GetDomInterestRateTickersResponseDto[]>} Mapped interest rate tickers
   * @throws {InternalServerErrorException} If there is an error getting interest rate tickers
   */
  async getInterestRateTickers(): Promise<GetDomInterestRateTickersResponseDto[]> {
    try {
      this.logger.info('Getting interest rate tickers from ODS');

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.INTEREST_RATE_TICKER,
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody<GetDomInterestRateTickersDomResponseDto[]> = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting interest rate tickers from ODS stored procedure, output %o', storedProcedureResult);

        throw new Error('Error getting interest rate tickers from ODS stored procedure');
      }

      return mapDomInterestRateTickers(storedProcedureJson.results);
    } catch (error) {
      this.logger.error('Error getting interest rate tickers from ODS %o', error);

      throw new InternalServerErrorException('Error getting interest rate tickers from ODS', { cause: error });
    }
  }

  /**
   * Get all currencies from ODS
   * @returns {Promise<GetDomCurrencyResponseDto[]>} Mapped currencies
   * @throws {InternalServerErrorException} If there is an error getting currencies
   */
  async getCurrencies(): Promise<GetDomCurrencyResponseDto[]> {
    try {
      this.logger.info('Getting currencies from ODS');

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.CURRENCY,
        queryPageSize: 100,
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody<GetDomCurrencyOdsResponseDto[]> = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting currencies from ODS stored procedure, output %o', storedProcedureResult);

        throw new Error('Error getting currencies from ODS stored procedure');
      }

      return mapDomCurrencies(storedProcedureJson.results);
    } catch (error) {
      this.logger.error('Error getting currencies from ODS %o', error);

      throw new InternalServerErrorException('Error getting currencies from ODS', { cause: error });
    }
  }

  /**
   * Gets interest rates for a ticker within a date range from ODS
   * @param {string} rateCode The interest rate ticker code to query
   * @param {string} endDate The end date (inclusive) to retrieve interest rates until
   * @param {string} startDate Optional start date (inclusive) to retrieve interest rates from. If omitted, only the rate for the end date is returned.
   *
   * @returns {Promise<GetDomInterestRateResponseDto[]>} The interest rates
   * @throws {InternalServerErrorException} If there is an error trying to get the interest rates
   */
  async getInterestRates(rateCode: string, endDate: string, startDate?: string): Promise<GetDomInterestRateResponseDto[]> {
    try {
      this.logger.info('Getting interest rates for %s from ODS', rateCode);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.INTEREST_RATE,
        queryParameters: {
          interest_rate_ticker_code: rateCode,
          interest_rate_datetime: endDate,
          ...(startDate && { interest_rate_start_datetime: startDate }),
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody<GetDomInterestRateOdsResponseDto[]> = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting interest rates for %s from ODS stored procedure, output %o', rateCode, storedProcedureResult);

        throw new Error(`Error getting interest rates for ${rateCode} from ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson) || storedProcedureJson?.results === undefined) {
        this.logger.error('Error getting interest rates for %s from ODS stored procedure - empty/undefined, output %o', rateCode, storedProcedureResult);

        return [];
      }

      return mapDomInterestRates(storedProcedureJson.results);
    } catch (error) {
      this.logger.error('Error getting interest rates for %s from ODS %o', rateCode, error);

      throw new InternalServerErrorException(`Error getting interest rates for ${rateCode} from ODS`, { cause: error });
    }
  }

  /**
   * Gets all currently-active interest rates from the ODS `legacy_interest_rate` query.
   *
   * @returns {Promise<GetInterestRateResponseDto[]>} The interest rates
   * @throws {InternalServerErrorException} If there is an error trying to get the interest rates
   */
  async getLegacyInterestRates(): Promise<GetInterestRateResponseDto[]> {
    try {
      this.logger.info('Getting legacy interest rates from ODS');

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.LEGACY_INTEREST_RATE,
        queryParameters: {
          interest_rate_datetime: DATE.MAXIMUM_LIMIT,
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody<GetInterestRateOdsResponseDto[]> = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting legacy interest rates from ODS stored procedure, output %o', storedProcedureResult);

        throw new Error('Error getting legacy interest rates from ODS stored procedure');
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson) || storedProcedureJson?.results === undefined) {
        this.logger.error('Error getting legacy interest rates from ODS stored procedure - empty/undefined, output %o', storedProcedureResult);

        return [];
      }

      return mapInterestRates(storedProcedureJson.results);
    } catch (error) {
      this.logger.error('Error getting legacy interest rates from ODS %o', error);

      throw new InternalServerErrorException('Error getting legacy interest rates from ODS', { cause: error });
    }
  }

  /**
   * Gets a currency exchange rate for a source/target currency pair on a given date, from the ODS `legacy_currency_exchange_rate` query.
   * @param {string} source The ISO 3 alpha code of the source currency
   * @param {string} target The ISO 3 alpha code of the target currency
   * @param {string} [exchangeRateDate] Optional exchange rate date to retrieve. Defaults to now.
   *
   * @returns {Promise<GetCurrencyExchangeRateResponseDto[]>} The currency exchange rates
   * @throws {InternalServerErrorException} If there is an error trying to get the currency exchange rate, or if ODS
   * reports a non-zero result count without providing the corresponding results
   */
  async getLegacyCurrencyExchangeRate(source: string, target: string, optionalExchangeRateDate?: string): Promise<GetCurrencyExchangeRateResponseDto[]> {
    const exchangeRateDate = optionalExchangeRateDate ?? new Date().toISOString();

    try {
      this.logger.info('Getting legacy currency exchange rate for %s-%s on %s from ODS', source, target, exchangeRateDate);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.LEGACY_CURRENCY_EXCHANGE_RATE,
        queryParameters: {
          source_currency_iso_code: source,
          target_currency_iso_code: target,
          currency_exchange_rate_datetime: exchangeRateDate,
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody<GetCurrencyExchangeRateOdsResponseDto[]> = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error(
          'Error getting legacy currency exchange rate for %s-%s on %s from ODS stored procedure, output %o',
          source,
          target,
          exchangeRateDate,
          storedProcedureResult,
        );

        throw new Error(`Error getting legacy currency exchange rate for ${source}-${target} on ${exchangeRateDate} from ODS stored procedure`);
      }

      if (storedProcedureJson?.total_result_count === 0) {
        return [];
      }

      if (storedProcedureJson?.results === undefined) {
        this.logger.error(
          'Error getting legacy currency exchange rate for %s-%s on %s from ODS stored procedure - a positive result count was reported with no results, output %o',
          source,
          target,
          exchangeRateDate,
          storedProcedureResult,
        );

        throw new Error(
          `Error getting legacy currency exchange rate for ${source}-${target} on ${exchangeRateDate} from ODS stored procedure - missing results`,
        );
      }

      return mapCurrencyExchangeRates(storedProcedureJson.results);
    } catch (error) {
      this.logger.error('Error getting legacy currency exchange rate for %s-%s on %s from ODS %o', source, target, exchangeRateDate, error);

      throw new InternalServerErrorException(`Error getting legacy currency exchange rate for ${source}-${target} on ${exchangeRateDate} from ODS`, {
        cause: error,
      });
    }
  }

  /**
   * Gets all currently-active yield rates from the ODS `legacy_yield_rate` query.
   *
   * @returns {Promise<GetYieldRateResponseDto[]>} The yield rates
   * @throws {InternalServerErrorException} If there is an error trying to get the yield rates, or if ODS
   * reports a non-zero result count without providing the corresponding results
   */
  async getLegacyYieldRates(): Promise<GetYieldRateResponseDto[]> {
    try {
      this.logger.info('Getting legacy yield rates from ODS');

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.LEGACY_YIELD_RATE,
        queryParameters: {
          yield_rate_datetime: DATE.MAXIMUM_LIMIT,
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);

      const storedProcedureJson: OdsStoredProcedureOutputBody<GetYieldRateOdsResponseDto[]> = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting legacy yield rates from ODS stored procedure, output %o', storedProcedureResult);

        throw new Error('Error getting legacy yield rates from ODS stored procedure');
      }

      if (storedProcedureJson?.total_result_count === 0) {
        return [];
      }

      if (storedProcedureJson?.results === undefined) {
        this.logger.error(
          'Error getting legacy yield rates from ODS stored procedure - a positive result count was reported with no results, output %o',
          storedProcedureResult,
        );

        throw new Error('Error getting legacy yield rates from ODS stored procedure - missing results');
      }

      return mapYieldRates(storedProcedureJson.results);
    } catch (error) {
      this.logger.error('Error getting legacy yield rates from ODS %o', error);

      throw new InternalServerErrorException('Error getting legacy yield rates from ODS', { cause: error });
    }
  }

  /**
   * Gets compounding index values for a ticker within a date range from ODS.
   * @param {string} rateCode The code of the interest rate ticker.
   * @param {string} endDate The end date for the compounding index query.
   * @param {string} [startDate] The optional start date for the compounding index query.
   *
   * @returns {Promise<GetDomCompoundingIndexResponseDto[]>} An array of compounding index values for the specified ticker and date range.
   * @throws {InternalServerErrorException} When there is an error retrieving compounding indices from ODS.
   */
  async getCompoundingIndices(rateCode: string, endDate: string, startDate?: string): Promise<GetDomCompoundingIndexResponseDto[]> {
    try {
      this.logger.info('Getting compounding indices for %s from ODS', rateCode);

      const storedProcedureInput = this.odsStoredProcedureService.createInput({
        entityToQuery: ODS_ENTITIES.COMPOUNDING_INTEREST_RATE,
        queryParameters: {
          interest_rate_ticker_code: rateCode,
          interest_rate_datetime: endDate,
          ...(startDate && { interest_rate_start_datetime: startDate }),
        },
      });

      const storedProcedureResult = await this.odsStoredProcedureService.call(storedProcedureInput);
      const storedProcedureJson: OdsStoredProcedureOutputBody<GetDomCompoundingIndexOdsResponseDto[]> = JSON.parse(storedProcedureResult);

      if (storedProcedureJson?.status !== STORED_PROCEDURE.SUCCESS) {
        this.logger.error('Error getting compounding indices for %s from ODS stored procedure, output %o', rateCode, storedProcedureResult);

        throw new Error(`Error getting compounding indices for ${rateCode} from ODS stored procedure`);
      }

      if (isStoredProcedureResultEmpty(storedProcedureJson) || storedProcedureJson?.results === undefined) {
        this.logger.error('Error getting compounding indices for %s from ODS stored procedure - empty/undefined, output %o', rateCode, storedProcedureResult);

        return [];
      }

      return mapDomCompoundingIndices(storedProcedureJson.results);
    } catch (error) {
      this.logger.error('Error getting compounding indices for %s from ODS %o', rateCode, error);

      throw new InternalServerErrorException(`Error getting compounding indices for ${rateCode} from ODS`, { cause: error });
    }
  }
}
