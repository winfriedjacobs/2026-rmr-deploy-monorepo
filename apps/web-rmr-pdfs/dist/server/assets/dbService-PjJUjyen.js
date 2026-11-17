//#region ../../packages/shared/src/db/dbService.ts
var dbService;
async function createDbService() {
	if (dbService) {
		console.log("XXX Using existing database service");
		return dbService;
	}
	process.env.TZ = "Europe/Berlin";
	const dbType = process.env.DB_TYPE;
	if (!dbType) throw new Error("No database type specified. Please set the DB_TYPE environment variable (e.g., DB_TYPE=oracle or DB_TYPE=sqlite).");
	switch (dbType.toLowerCase()) {
		case "oracle":
			console.log("Using an Oracle database");
			try {
				const { OracleService } = await import("./oracleServices-7BEdCMCs.js");
				dbService = new OracleService();
			} catch (err) {
				console.error("Error importing or initializing OracleService:", err);
			}
			break;
		case "sqlite":
			console.log("Using a SQLite database");
			try {
				console.log("Attempting to import sqliteService...");
				const { SQliteService } = await import("./sqliteService-DFUax3Ix.js");
				console.log("sqliteService imported successfully");
				dbService = new SQliteService();
			} catch (err) {
				console.error("Error importing or initializing SQliteService:", err);
				throw err;
			}
			break;
		default: throw new Error(`Unknown database type given: ${dbType}`);
	}
	if (typeof dbService === "undefined") throw new Error("No database service could be created. Check the database type and dependencies.");
	return dbService;
}

//#endregion
export { createDbService as t };
