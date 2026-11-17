import { Database } from "bun:sqlite";
import { existsSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { t as BasicDbService } from "./basicDbService-CKzXEmw5.js";
import { t as toSQLiteString } from "./date-gsUn4wvx.js";
import { n as REGIONS_WITH_BORDERS } from "./regions-DT5kjU6f.js";

//#region ../../packages/shared/src/db/sqliteService.ts
function createDbClient() {
	const envDbPath = process.env.DB_PATH || "";
	const dbPath = isAbsolute(envDbPath) ? envDbPath : join(process.cwd(), envDbPath);
	if (!existsSync(dbPath)) throw new Error(`Datenbank nicht gefunden unter: ${dbPath}`);
	return new Database(dbPath);
}
/**
* Stellt eine Verbindung zur SQLite-Datenbank her und stellt Methoden zur Verwaltung der Daten bereit.
*/
var SQliteService = class extends BasicDbService {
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
	async fetchNullwerteDMSForMessstelle(Messstelle) {
		if (!this.db) throw new Error("Database not initialized");
		return this.db.prepare("SELECT * FROM \"NullwerteDMS\" WHERE Messstelle = ?").get(Messstelle);
	}
	async fetchNullwerteMessstellenForRange(messstellenRange) {
		if (!this.db) throw new Error("Database not initialized");
		const { messstelleVon, messstelleBis } = messstellenRange;
		if (messstelleVon === void 0 || messstelleVon === null || messstelleBis === void 0 || messstelleBis === null) return [];
		return this.db.prepare(`
      SELECT * FROM "NullwerteDMS" 
      WHERE "Messstelle" >= ? AND "Messstelle" <= ?
      ORDER BY "Messstelle" ASC, "Messdatum" ASC;
    `).all(messstelleVon, messstelleBis);
	}
	async *fetchProtokollDMSForMessungen(forMessungen = []) {
		console.log("XXX forMessungen", forMessungen);
		if (!this.db) throw new Error("Database not initialized");
		let sql = `
        SELECT * FROM "ProtokollDMS"
    `;
		const params = [];
		if (forMessungen.length > 0) {
			const conditions = forMessungen.map(([messstelle, datum]) => {
				params.push(messstelle);
				params.push(toSQLiteString(datum));
				return "(\"Messstelle\" = ? AND \"MessdatumUhrzeit\" = ?)";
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
		} finally {
			query.finalize();
		}
	}
	async *fetchProtokollDMSWithHashKeyOfPdf() {
		if (!this.db) throw new Error("Database not initialized");
		const query = this.db.prepare(`
        SELECT
            p.*,
            pp.hash_key_of_pdf
        FROM "ProtokollDMS" p
        LEFT JOIN "ProtokollDMS_pdf_created" pp 
            USING ("Messstelle", "MessdatumUhrzeit")
        ORDER BY p."Messstelle", p."MessdatumUhrzeit";
    `);
		try {
			yield* query.iterate();
		} finally {
			query.finalize();
		}
	}
	async fetchNullwerteSDM(Messstelle) {
		if (!this.db) throw new Error("Database not initialized");
		return this.db.prepare("SELECT * FROM \"NullwerteSDM\" WHERE Messstelle = ?").get(Messstelle);
	}
	async *fetchProtokollSDM() {
		if (!this.db) throw new Error("Database not initialized");
		const query = this.db.prepare(`
        SELECT * 
        FROM "ProtokollSDM"
        ORDER BY "Messstelle", "MessdatumUhrzeit";
    `);
		try {
			yield* query.iterate();
		} finally {
			query.finalize();
		}
	}
	async fetchMessungenFromDb(messstelle) {
		console.log("XXX getDmsMessungenFromDb", messstelle);
		if (!this.db || messstelle === null || messstelle === void 0) return [];
		return this.db.prepare(`
      SELECT "Messstelle", "MessdatumUhrzeit" FROM "ProtokollDMS" 
      where "Messstelle" = ?
      order by "MessdatumUhrzeit" desc;
    `).all(messstelle);
	}
	async fetchNullwerteMessstellenForRegionFromDb(region) {
		console.log("XXX getDmsMessstellenForRegionFromDb", region);
		const [upper, lower] = REGIONS_WITH_BORDERS[region] ?? [0, 0];
		return this.db.prepare(`
      SELECT DISTINCT("Messstelle") FROM "ProtokollDMS" 
      WHERE "Messstelle" BETWEEN ? AND ?
      ORDER BY "Messstelle"
    `).all(upper, lower);
	}
};

//#endregion
export { SQliteService };
