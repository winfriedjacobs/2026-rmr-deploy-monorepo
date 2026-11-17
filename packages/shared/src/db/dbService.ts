import type { BasicDbService } from "./basicDbService";

// local Singleton object
let dbService: BasicDbService | undefined;

export async function createDbService(): Promise<BasicDbService> {
  if (dbService) {
    // console.log("XXX Using existing database service");
    return dbService;
  }

  // Set TZ to Europe/Berlin to ensure consistent date handling across environments
  // especially for Oracle DATE columns that are converted to JS Date objects.
  // process.env.TZ must be set before the V8/libuv timezone is initialized — which
  // happens very early in the process lifecycle. Setting it at runtime (like on
  // line 16 of dbService.ts) is unreliable.
  // We set TZ=Europe/Berlin in two .env files and in the docker-compose.yml file.
  // The process.env.TZ = "Europe/Berlin" in dbService.ts is a runtime fallback for cases
  // where the env var isn't pre-set (e.g., local dev without the .env loaded), but it's
  // the less reliable path.
  process.env.TZ = "Europe/Berlin";

  const dbType = process.env.DB_TYPE;

  if (!dbType) {
    throw new Error(
      "No database type specified. Please set the DB_TYPE environment variable (e.g., DB_TYPE=oracle or DB_TYPE=sqlite).",
    );
  }

  switch (dbType.toLowerCase()) {
    case "oracle": {
      console.log("Using an Oracle database");
      try {
        const { OracleService } = await import("./oracleServices");
        dbService = new OracleService();
      } catch (err) {
        console.error("Error importing or initializing OracleService:", err);
      }
      break;
    }
    case "sqlite": {
      console.log("Using a SQLite database");
      try {
        console.log("Attempting to import sqliteService...");
        const { SQliteService } = await import("./sqliteService");
        console.log("sqliteService imported successfully");
        dbService = new SQliteService();
      } catch (err) {
        console.error("Error importing or initializing SQliteService:", err);
        throw err;
      }
      break;
    }
    default:
      throw new Error(`Unknown database type given: ${dbType}`);
  }

  if (typeof dbService === "undefined") {
    throw new Error(
      "No database service could be created. Check the database type and dependencies.",
    );
  }
  return dbService;
}
