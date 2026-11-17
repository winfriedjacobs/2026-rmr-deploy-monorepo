"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDbPool = getDbPool;
exports.closePool = closePool;
const oracledb_1 = __importDefault(require("oracledb"));
const dbConfig_1 = require("./dbConfig");
// local Singleton object
let pool = null;
/**
 * Retrieves a singleton database connection pool. If the pool does not exist,
 * it creates one based on the provided configuration.
 *
 * @return {Promise<Pool>} A promise that resolves to the database connection pool instance.
 */
async function getDbPool() {
    if (!pool) {
        pool = await oracledb_1.default.createPool({
            user: dbConfig_1.dbConfig.user,
            password: dbConfig_1.dbConfig.password,
            connectString: dbConfig_1.dbConfig.connectString,
            poolMin: 2,
            poolMax: 10,
            poolIncrement: 1,
        });
    }
    return pool;
}
/**
 * Closes the singleton database connection pool if it exists.
 */
async function closePool() {
    if (pool) {
        await pool.close(0);
        pool = null;
    }
}
