import oracledb, { type Pool } from "oracledb";
import { dbConfig } from "./dbConfig";

// local Singleton object
let pool: Pool | null = null;

/**
 * Retrieves a singleton database connection pool. If the pool does not exist,
 * it creates one based on the provided configuration.
 *
 * @return {Promise<Pool>} A promise that resolves to the database connection pool instance.
 */
export async function getDbPool(): Promise<Pool> {
  if (!pool) {
    pool = await oracledb.createPool({
      user: dbConfig.user,
      password: dbConfig.password,
      connectString: dbConfig.connectString,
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
export async function closePool(): Promise<void> {
  if (pool) {
    await pool.close(0);
    pool = null;
  }
}
