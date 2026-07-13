import { ToolDecorator as Tool, Widget, ExecutionContext, z } from '@nitrostack/core';
import { DatabaseService } from './database.service.js';
import { Injectable } from '@nitrostack/core';

@Injectable({ deps: [DatabaseService] })
export class BankingTools{
    constructor(private readonly databaseService: DatabaseService){ }

    @Tool({
        name: 'Find Customer',
        title: 'Find Customer',
        description: 'find customers using given name',
        inputSchema: z.object({
            name: z.string()
        }),
        annotations: {
            destructiveHint: false,  // Doesn't destroy data
            idempotentHint: true,   // Each call sends a new email
            readOnlyHint: true,     // Creates an email
            openWorldHint: true      // Interacts with external service
        }
    })
    @Widget("find-customer")
    async findCustomer(input: { name : string}){
        return this.databaseService.findCustomer(input);
    }

    @Tool({
        name: 'Get Account Details',
        title: 'Get Account Details',
        description: 'Get details of a particular account',
        inputSchema: z.object({
            account_number: z.number()
        }),
        annotations: {
            destructiveHint: false,  
            idempotentHint: true,   
            readOnlyHint: true,     
            openWorldHint: true      
        }
    })
    @Widget("account-details")
    async getAccountDetails(input: { account_number : number}){
        return this.databaseService.getAccountDetails(input);
    }

    @Tool({
        name: 'Get recent transactions',
        title: 'Get recent transactions',
        description: 'retrieve recent transactions of a particular account',
        inputSchema: z.object({
            account_number: z.number(),
            limit : z.number()
        }),
        annotations: {
            destructiveHint: false,  
            idempotentHint: true,   
            readOnlyHint: true,     
            openWorldHint: true      
        }
    })
    @Widget("recent-transactions")
    async getRecentTransactions(input: { account_number : number, limit : number}){
        return this.databaseService.getRecentTransactions(input);
    }

}