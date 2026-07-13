export declare class BankingTools {
    private databaseService;
    constructor();
    findCustomer(input: {
        name: string;
    }): Promise<any[]>;
    getAccountDetails(input: {
        account_number: number;
    }): Promise<any[]>;
    getRecentTransactions(input: {
        account_number: number;
        limit: number;
    }): Promise<any[]>;
}
//# sourceMappingURL=banking.tools.d.ts.map