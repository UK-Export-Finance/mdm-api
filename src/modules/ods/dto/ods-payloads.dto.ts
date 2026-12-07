/**
 * ODS Stored Procedure query params:
 * - Customer
 * - Deal
 * - Business centre
 * - Counterparty roles
 * - Industry
 * - Fee types
 * - Accrual schedule classifications
 * - Accrual frequencies
 * - Facility classifications
 * - Map SIC code to UKEF industry
 *
 * Stored Procedure query params can be found here:
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_accrual_schedule_classification.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_business_centre_non_working_day.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_business_centre.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_configuration_accrual_schedule.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_configuration_counterparty_role.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_configuration_fee.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_configuration_frequency.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_configuration_product.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_customer.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_deal.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_facility_classification.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_industry.sql
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_get_map_sic_code_to_ukef_industry.sql
 */
export type OdsStoredProcedureQueryParams = {
  business_centre_code?: string;
  non_working_day_start_date?: string;
  non_working_day_end_date?: string;
  classification_code?: string;
  classification_type_code?: string;
  counterpartyRoleType?: string;
  customer_party_unique_reference_number?: string;
  deal_code?: string;
  feeType?: string;
  frequencyCode?: string;
  industry_category?: string;
  industry_code?: string;
  productType?: string;
  sic_industry_code?: string;
  sic_section_code?: string;
  code?: string;
  interest_rate_ticker_code?: string;
  interest_rate_datetime?: string;
  interest_rate_start_datetime?: string;
  source_currency_iso_code?: string;
  target_currency_iso_code?: string;
  currency_exchange_rate_datetime?: string;
  yield_rate_datetime?: string;
};

/**
 * Stored Procedure input definition can be found here:
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_query.sql#L10-L14
 */
export type OdsStoredProcedureInput = {
  query_method: string;
  query_object: OdsEntity;
  query_page_size?: number;
  query_page_index: number;
  query_parameters: OdsStoredProcedureQueryParams;
};

/**
 * Stored Procedure output definition can be found here:
 * https://github.com/UK-Export-Finance/database-ods-datateam/blob/dev/t_apim/Stored%20Procedures/sp_ODS_query.sql#L279-L286
 */
export type OdsStoredProcedureOutputBody<TResult = Record<string, any>[]> = {
  query_request_id: string;
  message: string;
  status: 'SUCCESS' | 'ERROR';
  total_result_count: number;
  results: TResult;
};

export const ODS_ENTITIES = {
  ACCRUAL_SCHEDULE_CLASSIFICATION: 'accrual_schedule_classification',
  BUSINESS_CENTRE: 'business_centre',
  BUSINESS_CENTRE_NON_WORKING_DAY: 'business_centre_non_working_day',
  CURRENCY: 'currency',
  CONFIGURATION_ACCRUAL_SCHEDULE: 'configuration_accrual_schedule',
  CONFIGURATION_COUNTERPARTY_ROLE: 'configuration_counterparty_role',
  CONFIGURATION_FEE: 'configuration_fee',
  CONFIGURATION_FREQUENCY: 'configuration_frequency',
  CONFIGURATION_PRODUCT: 'configuration_product',
  CONFIGURATION_OBLIGATION_SUBTYPE: 'configuration_obligation_subtype',
  CUSTOMER: 'customer',
  DEAL: 'deal',
  FACILITY_CLASSIFICATION: 'facility_classification',
  OBLIGATION_CLASSIFICATION: 'obligation_classification',
  INDUSTRY: 'industry',
  COMPOUNDING_INTEREST_RATE: 'compounding_interest_rate',
  INTEREST_RATE: 'interest_rate',
  INTEREST_RATE_TICKER: 'interest_rate_ticker',
  LEGACY_CURRENCY_EXCHANGE_RATE: 'legacy_currency_exchange_rate',
  LEGACY_INTEREST_RATE: 'legacy_interest_rate',
  LEGACY_YIELD_RATE: 'legacy_yield_rate',
  SIC_CODE_TO_UKEF_INDUSTRY: 'map_sic_code_to_ukef_industry',
} as const;

export type OdsEntity = (typeof ODS_ENTITIES)[keyof typeof ODS_ENTITIES];

export const ODS_QUERY_PARAM_VALUES = {
  FEE_TYPE: 'feeType',
  FACILITY_CATEGORY: 'facilityCategory',
  COUNTERPARTY_ROLE_TYPE: 'counterpartyRoleType',
  UKEF: 'UKEF',
} as const;

export type OdsQueryParamValues = (typeof ODS_QUERY_PARAM_VALUES)[keyof typeof ODS_QUERY_PARAM_VALUES];
