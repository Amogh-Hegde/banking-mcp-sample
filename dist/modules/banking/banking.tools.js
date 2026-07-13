var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ToolDecorator as Tool, z } from '@nitrostack/core';
import { DatabaseService } from './database.service';
// @Injectable()
export class BankingTools {
    // constructor(
    //     private databaseService: DatabaseService
    // ) {
    //     console.log("DatabaseService =", this.databaseService);
    // }
    databaseService = new DatabaseService();
    constructor() {
        this.databaseService.connect().catch(console.error);
    }
    async findCustomer(input) {
        return this.databaseService.findCustomer(input);
    }
    async getAccountDetails(input) {
        return this.databaseService.getAccountDetails(input);
    }
    async getRecentTransactions(input) {
        return this.databaseService.getRecentTransactions(input);
    }
}
__decorate([
    Tool({
        name: 'Find Customer',
        title: 'Find Customer',
        description: 'find customers using given name',
        inputSchema: z.object({
            name: z.string()
        }),
        annotations: {
            destructiveHint: false, // Doesn't destroy data
            idempotentHint: true, // Each call sends a new email
            readOnlyHint: true, // Creates an email
            openWorldHint: true // Interacts with external service
        }
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankingTools.prototype, "findCustomer", null);
__decorate([
    Tool({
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
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankingTools.prototype, "getAccountDetails", null);
__decorate([
    Tool({
        name: 'Get recent transactions',
        title: 'Get recent transactions',
        description: 'retrieve recent transactions of a particular account',
        inputSchema: z.object({
            account_number: z.number()
        }),
        annotations: {
            destructiveHint: false,
            idempotentHint: true,
            readOnlyHint: true,
            openWorldHint: true
        }
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BankingTools.prototype, "getRecentTransactions", null);
//# sourceMappingURL=banking.tools.js.map