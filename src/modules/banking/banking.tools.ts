import { ToolDecorator as Tool, Widget, ExecutionContext, z } from '@nitrostack/core';
import { DatabaseService } from './database.service.js';

// @Injectable()
export class BankingTools{
    // constructor(
    //     private databaseService: DatabaseService
    // ) {
    //     console.log("DatabaseService =", this.databaseService);
    // }

    private databaseService = new DatabaseService();

    constructor(){
        this.databaseService.connect().catch(console.error);
    }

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
    
    async getRecentTransactions(input: { account_number : number, limit : number}){
        return this.databaseService.getRecentTransactions(input);
    }

}