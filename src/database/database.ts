import { Module } from '@nestjs/common';
import { postgresDataSource } from './postgres.providers';

@Module({
  providers: [{ provide: 'DATA_SOURCE', useValue: postgresDataSource }],
  exports: ['DATA_SOURCE'],
})
export class DatabaseModule {}
