import { Module } from '@nestjs/common';

import { MsSqlCisDatabaseModule } from './mssql-cis-database.module';
import { MsSqlMdmDatabaseModule } from './mssql-mdm-database.module';
import { MsSqlNumberGeneratorDatabaseModule } from './mssql-number-generator-database.module';
import { MsSqlOdsDatabaseModule } from './mssql-ods-database.module';

@Module({
  imports: [MsSqlMdmDatabaseModule, MsSqlCisDatabaseModule, MsSqlNumberGeneratorDatabaseModule, MsSqlOdsDatabaseModule],
  exports: [MsSqlMdmDatabaseModule, MsSqlCisDatabaseModule, MsSqlNumberGeneratorDatabaseModule, MsSqlOdsDatabaseModule],
})
export class DatabaseModule {}
