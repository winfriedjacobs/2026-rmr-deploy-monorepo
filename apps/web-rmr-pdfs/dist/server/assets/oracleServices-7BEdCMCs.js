import { from, toArray } from "ix/asynciterable";
import { map } from "ix/asynciterable/operators";
import oracledb from "oracledb";
import { t as BasicDbService } from "./basicDbService-CKzXEmw5.js";
import { n as REGIONS_WITH_BORDERS } from "./regions-DT5kjU6f.js";

//#region ../../packages/shared/src/db/oracleServices/dbConfig.ts
var dbConfig = {
	user: process.env.DB_USER,
	password: process.env.DB_PASSWORD,
	connectString: process.env.DB_CONNECT_STRING
};
//#endregion
//#region ../../packages/shared/src/db/oracleServices/pool.ts
var pool = null;
/**
* Retrieves a singleton database connection pool. If the pool does not exist,
* it creates one based on the provided configuration.
*
* @return {Promise<Pool>} A promise that resolves to the database connection pool instance.
*/
async function getDbPool() {
	if (!pool) pool = await oracledb.createPool({
		user: dbConfig.user,
		password: dbConfig.password,
		connectString: dbConfig.connectString,
		poolMin: 2,
		poolMax: 10,
		poolIncrement: 1
	});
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
//#endregion
//#region ../../packages/shared/src/db/oracleServices/index.ts
oracledb.fetchAsString = [oracledb.CLOB];
async function getDbConnection() {
	const pool = await getDbPool();
	try {
		return await pool.getConnection();
	} catch (err) {
		console.error("Error getting Oracle connection:", err);
		throw err;
	}
}
/**
* Stellt eine Verbindung zur Oracle-Datenbank her.
*/
var OracleService = class extends BasicDbService {
	constructor(..._args) {
		super(..._args);
		this.connection = null;
	}
	async ensureDb() {
		if (!this.connection) this.connection = await getDbConnection();
		if (!this.connection) throw new Error("Database connection not established");
	}
	async *queryStream(sql, bindParams = [], resultAsArray = false) {
		await this.ensureDb();
		const result = this.connection?.queryStream(sql, bindParams, { outFormat: resultAsArray ? oracledb.OUT_FORMAT_ARRAY : oracledb.OUT_FORMAT_OBJECT });
		if (result) yield* result;
	}
	async close() {
		if (this.connection) {
			await this.connection.close();
			this.connection = null;
		}
		await closePool();
	}
	async fetchNullwerteDMSForMessstelle(Messstelle) {
		return (await this.queryStream("SELECT * FROM DMSSDM.\"NullwerteDMS\" WHERE \"Messstelle\" = :1", [Messstelle]).next()).value;
	}
	async *fetchNullwerteMessstellenForRangeAsStream(messstellenRange, reducedColumns = true) {
		const { typ, von, bis } = messstellenRange;
		if (von === void 0 || von === null || bis === void 0 || bis === null) return;
		const wandstaerke = typ === "DMS" ? "Wandstärke DMS" : "Wandstärke SDM";
		const tableName = typ === "DMS" ? "NullwerteDMS" : "NullwerteSDM";
		const leftJoinWandstaerke = reducedColumns ? "" : `LEFT JOIN DMSSDM."Wandstaerken" w ON n."Messstelle" = w."Messstelle"`;
		const sql = `
      ${reducedColumns ? `SELECT n."Messstelle", n."Messdatum", n."Mess-Anlass", n."Bemerkungen" ` : `SELECT n.*, w."${wandstaerke}" as "Wandstaerke"`}
      FROM DMSSDM."${tableName}" n
      ${leftJoinWandstaerke} 
      WHERE n."Messstelle" BETWEEN :von AND :bis
      order by n."Messstelle" asc, n."Messdatum" asc
    `;
		const stream = this.queryStream(sql, {
			von,
			bis
		}, false);
		if (stream) yield* stream;
	}
	async fetchNullwerteMessstellenForRange(messstellenRange, reducedColumns = true) {
		return await toArray(from(this.fetchNullwerteMessstellenForRangeAsStream(messstellenRange, reducedColumns)));
	}
	async fetchProtokollMessstellenForRange(messstellenRange) {
		const { typ, von, bis } = messstellenRange;
		if (von === void 0 || von === null || bis === void 0 || bis === null) return [];
		const sql = `
      -- SELECT *
      SELECT "Messstelle", "Messdatum", "Mess-Anlass", "Bemerkungen"
      FROM DMSSDM."${typ === "DMS" ? "ProtokollDMS" : "ProtokollSDM"}" 
      WHERE "Messstelle" BETWEEN :von AND :bis
      order by "Messstelle" asc, "Messdatum" asc
    `;
		return toArray(from(this.queryStream(sql, {
			von,
			bis
		}, false)));
	}
	async *fetchProtokollDMSForMessungen(forMessungen = []) {
		const [sqlWhere, bindParams] = makeWhereExpressionForMessungen(forMessungen);
		const sql = `
        SELECT * 
        FROM DMSSDM."ProtokollDMS"
        ${sqlWhere}
        ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;
		const stream = this.queryStream(sql, bindParams);
		if (stream) yield* stream;
	}
	async *fetchProtokollDMSForMessung(messung) {
		const sql = `
      WITH CurrentTable AS (
          SELECT * 
          FROM DMSSDM."ProtokollDMS"
          WHERE "Messstelle" = :Messstelle 
            AND "MessdatumUhrzeit" = :MessdatumUhrzeit
      ),
      PredecessorTable AS (
          SELECT * 
          FROM DMSSDM."ProtokollDMS"
          WHERE (
              "Messstelle" = :Messstelle 
                AND "MessdatumUhrzeit" < :MessdatumUhrzeit
              )
          ORDER BY "Messstelle" DESC, "MessdatumUhrzeit" DESC
          FETCH FIRST 1 ROW ONLY
      )
      SELECT * FROM CurrentTable
      UNION ALL
      SELECT * FROM PredecessorTable
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;
		const [Messstelle, MessdatumUhrzeit] = messung;
		const stream = this.queryStream(sql, {
			Messstelle,
			MessdatumUhrzeit
		});
		if (stream) yield* stream;
	}
	async *fetchProtokollDMSForMessstellen(forMessstellen = []) {
		const [sqlWhere, bindParams] = makeWhereExpressionForMessstellen(forMessstellen);
		console.log("XXX-10 fetchProtokollDMS sqlWhere:", sqlWhere);
		console.log("XXX-11 fetchProtokollDMS bindParams:", bindParams);
		const sql = `
        SELECT * 
        FROM DMSSDM."ProtokollDMS"
        ${sqlWhere}
        ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;
		const stream = this.queryStream(sql, bindParams);
		if (stream) yield* stream;
	}
	async fetchNullwerteSDM(Messstelle) {
		return (await this.queryStream("SELECT * FROM DMSSDM.\"NullwerteSDM\" WHERE \"Messstelle\" = :1", [Messstelle]).next()).value;
	}
	async *fetchProtokollSDM() {
		const stream = this.queryStream(`
        SELECT * 
        FROM DMSSDM."ProtokollSDM"
        ORDER BY "Messstelle", "MessdatumUhrzeit"
    `);
		if (stream) yield* stream;
	}
	async *fetchAllDmsMessungenFromDb() {
		console.log("XXX es wird stream");
		const stream = this.queryStream(`
      SELECT "Messstelle", "MessdatumUhrzeit" FROM DMSSDM."ProtokollDMS" 
      order by "Messstelle", "MessdatumUhrzeit"
    `, [], true);
		if (stream) yield* stream;
	}
	async fetchNullwerteMessstellenForRegionFromDb(typ, region) {
		const [upper, lower] = REGIONS_WITH_BORDERS[region] ?? [0, 0];
		const sql = `
      SELECT DISTINCT("Messstelle") FROM DMSSDM."${typ === "DMS" ? "NullwerteDMS" : "NullwerteSDM"}" 
      WHERE "Messstelle" BETWEEN :upper AND :lower
      ORDER BY "Messstelle"
    `;
		return toArray(from(this.queryStream(sql, {
			upper,
			lower
		}, true)).pipe(map(([num]) => num)));
	}
	async fetchProtokollMessstellenForRegionFromDb(typ, region) {
		const [upper, lower] = REGIONS_WITH_BORDERS[region] ?? [0, 0];
		const sql = `
      SELECT DISTINCT("Messstelle") FROM DMSSDM."${typ === "DMS" ? "ProtokollDMS" : "ProtokollSDM"}"
      WHERE "Messstelle" BETWEEN :upper AND :lower
      ORDER BY "Messstelle";
    `;
		return toArray(from(this.queryStream(sql, {
			upper,
			lower
		}, true)).pipe(map(([num]) => num)));
	}
	async fetchMessungenFromDb(typ, messstelle) {
		if (typ === null || typ === void 0 || messstelle === null || messstelle === void 0) return [];
		const sql = `
      SELECT "Messstelle", "MessdatumUhrzeit" FROM DMSSDM."${typ === "DMS" ? "ProtokollDMS" : "ProtokollSDM"}" 
      where "Messstelle" = :messstelle
      order by "MessdatumUhrzeit" asc
    `;
		return toArray(from(this.queryStream(sql, { messstelle }, true)));
	}
};
var makeWhereExpressionForMessungen = (messungen) => {
	if (messungen.length === 0) return ["", []];
	const parameters = [];
	const conditions = [];
	messungen.forEach(([messstelle, datum], index) => {
		parameters.push(messstelle);
		parameters.push(datum);
		const p1 = index * 2 + 1;
		const p2 = index * 2 + 2;
		conditions.push(`("Messstelle" = :${p1} AND "MessdatumUhrzeit" = :${p2})`);
	});
	return [`WHERE ${conditions.join(" OR ")}`, parameters];
};
var makeWhereExpressionForMessstellen = (messstellen) => {
	if (messstellen.length === 0) return ["", []];
	const parameters = [];
	const conditions = [];
	messstellen.forEach((messstelle, index) => {
		parameters.push(messstelle);
		const p = index + 1;
		conditions.push(`("Messstelle" = :${p})`);
	});
	return [`WHERE ${conditions.join(" OR ")}`, parameters];
};

//#endregion
export { OracleService };
