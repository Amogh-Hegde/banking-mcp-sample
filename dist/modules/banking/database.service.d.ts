export declare class DatabaseService {
    private client;
    connect(): Promise<void>;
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
//# sourceMappingURL=database.service.d.ts.map