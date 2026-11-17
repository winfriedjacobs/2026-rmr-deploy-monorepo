import { type Pool } from "oracledb";
/**
 * Retrieves a singleton database connection pool. If the pool does not exist,
 * it creates one based on the provided configuration.
 *
 * @return {Promise<Pool>} A promise that resolves to the database connection pool instance.
 */
export declare function getDbPool(): Promise<Pool>;
/**
 * Closes the singleton database connection pool if it exists.
 */
export declare function closePool(): Promise<void>;
