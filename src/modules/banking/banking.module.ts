import { Module } from '@nitrostack/core';
import { BankingTools } from './banking.tools.js';
import { DatabaseService } from './database.service.js';

@Module({
  name: 'bank info retriever',
  description: 'retrieves basic user info',
  controllers: [BankingTools],
  providers : [DatabaseService]
})
export class BankingModule {}

