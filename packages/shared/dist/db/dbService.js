"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDbService = createDbService;
// local Singleton object
let dbService;
async function createDbService() {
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
        throw new Error("No database type specified. Please set the DB_TYPE environment variable (e.g., DB_TYPE=oracle or DB_TYPE=sqlite).");
    }
    switch (dbType.toLowerCase()) {
        case "oracle": {
            console.log("Using an Oracle database");
            try {
                const { OracleService } = await Promise.resolve().then(() => __importStar(require("./oracleServices")));
                dbService = new OracleService();
            }
            catch (err) {
                console.error("Error importing or initializing OracleService:", err);
            }
            break;
        }
        case "sqlite": {
            console.log("Using a SQLite database");
            try {
                console.log("Attempting to import sqliteService...");
                const { SQliteService } = await Promise.resolve().then(() => __importStar(require("./sqliteService")));
                console.log("sqliteService imported successfully");
                dbService = new SQliteService();
            }
            catch (err) {
                console.error("Error importing or initializing SQliteService:", err);
                throw err;
            }
            break;
        }
        default:
            throw new Error(`Unknown database type given: ${dbType}`);
    }
    if (typeof dbService === "undefined") {
        throw new Error("No database service could be created. Check the database type and dependencies.");
    }
    return dbService;
}
