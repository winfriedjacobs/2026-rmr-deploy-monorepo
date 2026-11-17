"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SQliteService = void 0;
const bun_sqlite_1 = require("bun:sqlite");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const arrays_1 = require("@packages/shared/common/utils/arrays");
const formatDate_1 = require("@packages/shared/common/utils/formatDate");
const lodash_1 = __importDefault(require("lodash"));
const regions_1 = require("../common/constants/regions");
const basicDbService_1 = require("./basicDbService");
// private
function createDbClient() {
    const envDbPath = process.env.DB_PATH || "";
    const dbPath = (0, node_path_1.isAbsolute)(envDbPath)
        ? envDbPath
        : (0, node_path_1.join)(process.cwd(), envDbPath);
    if (!(0, node_fs_1.existsSync)(dbPath)) {
        throw new Error(`Datenbank nicht gefunden unter: ${dbPath}`);
    }
    // In Bun wird die Database-Klasse aus 'bun:sqlite' importiert (ist aber ansonsten auch ohne Import verfügbar).
    return new bun_sqlite_1.Database(dbPath);
}
// public
/**
 * Stellt eine Verbindung zur SQLite-Datenbank her und stellt Methoden zur Verwaltung der Daten bereit.
 */
class SQliteService extends basicDbService_1.BasicDbService {
    constructor() {
        super();
        this.db = null;
        this.db = createDbClient();
    }
    close() {
        if (this.db) {
            this.db.close();
            this.db = null;
        }
    }
    // DMS
    async fetchNullwerteDMSForMessstelle(Messstelle) {
        if (!this.db) {
            throw new Error("Database not initialized");
        }
        const sql = 'SELECT * FROM "NullwerteDMS" WHERE Messstelle = ?';
        const query = this.db.prepare(sql);
        // query.get() is synchronous in bun:sqlite
        return query.get(Messstelle);
    }
    async fetchNullwerteMesssungenForRange(messstellenRange) {
        if (!this.db) {
            throw new Error("Database not initialized");
        }
        const { messstelleVon, messstelleBis } = messstellenRange;
        if (messstelleVon === undefined ||
            messstelleVon === null ||
            messstelleBis === undefined ||
            messstelleBis === null) {
            return [];
        }
        const sql = `
      SELECT * FROM "NullwerteDMS" 
      WHERE "Messstelle" >= ? AND "Messstelle" <= ?
      ORDER BY "Messstelle" ASC, "Messdatum" ASC;
    `;
        const query = this.db.prepare(sql);
        return query.all(messstelleVon, messstelleBis);
    }
    async *fetchProtokollDMSForMessungen(forMessungen = []) {
        console.log("XXX forMessungen", forMessungen);
        if (!this.db) {
            throw new Error("Database not initialized");
        }
        let sql = `
        SELECT * FROM "ProtokollDMS"
    `;
        const params = [];
        if (forMessungen.length > 0) {
            const conditions = forMessungen.map(([messstelle, datum]) => {
                params.push(messstelle);
                params.push((0, formatDate_1.toSQLiteString)(datum));
                return '("Messstelle" = ? AND "MessdatumUhrzeit" = ?)';
            });
            sql += ` WHERE ${conditions.join(" OR ")}`;
        }
        sql += ` ORDER BY "Messstelle", "MessdatumUhrzeit";`;
        console.log("XXX sql", sql);
        console.log("XXX params", params);
        const query = this.db.prepare(sql);
        console.log("XXX query all", [...query.iterate(...params)]);
        try {
            yield* query.iterate(...params);
        }
        finally {
            query.finalize();
        }
    }
    // SDM
    async fetchNullwerteSDMForMessstelle(Messstelle) {
        if (!this.db) {
            throw new Error("Database not initialized");
        }
        const sql = 'SELECT * FROM "NullwerteSDM" WHERE Messstelle = ?';
        const query = this.db.prepare(sql);
        // query.get() is synchronous in bun:sqlite
        return query.get(Messstelle);
    }
    async *fetchProtokollSDM() {
        if (!this.db) {
            throw new Error("Database not initialized");
        }
        const sql = `
        SELECT * 
        FROM "ProtokollSDM"
        ORDER BY "Messstelle", "MessdatumUhrzeit";
    `;
        const query = this.db.prepare(sql);
        try {
            yield* query.iterate();
        }
        finally {
            query.finalize();
        }
    }
    async fetchMessungenFromDb(messstelle) {
        console.log("XXX getDmsMessungenFromDb", messstelle);
        if (!this.db || lodash_1.default.isNil(messstelle)) {
            return [];
        }
        const sql = `
      SELECT "Messstelle", "MessdatumUhrzeit" FROM "ProtokollDMS" 
      where "Messstelle" = ?
      order by "MessdatumUhrzeit" desc;
    `;
        const query = this.db.prepare(sql);
        return /* results = */ query.all(messstelle);
    }
    async fetchNullwerteMessstellenForRegionFromDb(region) {
        console.log("XXX getDmsMessstellenForRegionFromDb", region);
        const [lower, upper] = (0, arrays_1.firstAndLast)(regions_1.REGIONS_WITH_BORDERS[region]);
        const sql = `
      SELECT DISTINCT("Messstelle") FROM "ProtokollDMS" 
      WHERE "Messstelle" BETWEEN ? AND ?
      ORDER BY "Messstelle"
    `;
        const query = this.db.prepare(sql);
        return /* results = */ query.all(lower, upper);
    }
}
exports.SQliteService = SQliteService;
