import { Injectable } from "@nitrostack/core"
import { Pool } from "pg"

@Injectable()
export class DatabaseService{
    private pool = new Pool({
        connectionString: process.env.DATABASE_URL,
    });
    
    async findCustomer(input : {name : string}){
        const result = await this.pool.query(
            "SELECT * FROM CUSTOMERS WHERE name=$1 LIMIT 5;",
            [input.name]
        );
        return {customer: result.rows};
    }

    async getAccountDetails(input : {account_number : number}){
        const result = await this.pool.query(
            "SELECT * FROM accounts WHERE account_number = $1 LIMIT 5;",
            [input.account_number]
        )
        return {account : result.rows};
    }

    async getRecentTransactions(input : {account_number : number, limit : number}){
        const result = await this.pool.query(
            "SELECT * FROM transactions WHERE from_account = $1 LIMIT $2;",
            [input.account_number,input.limit]
        )
        return {transactions: result.rows};
    }
}