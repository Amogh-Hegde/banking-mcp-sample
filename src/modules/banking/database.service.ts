import { Injectable } from "@nitrostack/core"
import { Client } from "pg"
import { IntegerSchema } from "zod/v4/core/json-schema";
@Injectable()
export class DatabaseService{
    private client = new Client({
        connectionString : process.env.DATABASE_URL
    })
    async connect(){
        await this.client.connect();
    }
    async findCustomer(input : {name : string}){
        const result = await this.client.query(
            "SELECT * FROM CUSTOMERS WHERE name=$1 LIMIT 5;",
            [input.name]
        );
        return result.rows;
    }

    async getAccountDetails(input : {account_number : number}){
        const result = await this.client.query(
            "SELECT * FROM accounts WHERE account_number = $1 LIMIT 5;",
            [input.account_number]
        )
        return result.rows;
    }

    async getRecentTransactions(input : {account_number : number, limit : number}){
        const result = await this.client.query(
            "SELECT * FROM transactions WHERE from_account = $1 LIMIT $2;",
            [input.account_number,input.limit]
        )
        return result.rows;
    }
}