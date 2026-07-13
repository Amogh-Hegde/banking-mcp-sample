var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from "@nitrostack/core";
import { Client } from "pg";
let DatabaseService = class DatabaseService {
    client = new Client({
        connectionString: process.env.DATABASE_URL
    });
    async connect() {
        await this.client.connect();
    }
    async findCustomer(input) {
        const result = await this.client.query("SELECT * FROM CUSTOMERS WHERE name=$1 LIMIT 5;", [input.name]);
        return result.rows;
    }
    async getAccountDetails(input) {
        const result = await this.client.query("SELECT * FROM accounts WHERE account_number = $1 LIMIT 5;", [input.account_number]);
        return result.rows;
    }
    async getRecentTransactions(input) {
        const result = await this.client.query("SELECT * FROM transactions WHERE from_account = $1 LIMIT $2;", [input.account_number, input.limit]);
        return result.rows;
    }
};
DatabaseService = __decorate([
    Injectable()
], DatabaseService);
export { DatabaseService };
//# sourceMappingURL=database.service.js.map