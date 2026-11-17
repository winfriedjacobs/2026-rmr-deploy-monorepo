import { o as __toESM } from "../_runtime.mjs";
import { t as require_lodash } from "../_libs/lodash.mjs";
import { a as map, c as from, o as toArray } from "../_libs/ix.mjs";
import { n as REGIONS_WITH_BORDERS, r as REGIONS_WITH_BORDERS_DISTANZ } from "./regions-W3P9Uazn.mjs";
import { n as firstAndLast, t as BasicDbService } from "./basicDbService-BYLZFWlJ.mjs";
import oracledb from "oracledb";
//#region node_modules/.nitro/vite/services/ssr/assets/oracleServices-omf7FGda.js
var import_lodash = /* @__PURE__ */ __toESM(require_lodash());
var paramPrefix$1 = "distanzstelleSued";
function makeParameterName$1(index) {
	return `${paramPrefix$1}${index}`;
}
/**
* Generates a comma-separated string of placeholder names for the "Süd" region "Distanz"-measurement points.
* Each placeholder name is prefixed with a colon (":") and follows the pattern "distanzstelleSued{index}"
* where {index} is the position of the measurement point within the region.
*
* The result is a string of placeholder names for the "Süd" region "Distanz"-measurement points, separated by commas,
* and is used in an Oracle database query to bind measurement points.
*
* Used together with distanzsellenSuedParams to bind "Distanz"-measurement points to an Oracle database query.
*
* @return {string} A string of placeholder names for the "Süd" region "Distanz"-measurement points, separated by commas.
*/
function distanzstellenSuedBindNames() {
	return REGIONS_WITH_BORDERS_DISTANZ.Süd.map((_, index) => makeParameterName$1(index)).map((name) => `:${name}`).join(", ");
}
/**
* Generates and returns a set of bind parameters for the "Süd" region's "Distanz"-measurement points.
* These are used to bind measurement points to an Oracle database query.
*
* Used together with distanzstellenSuedBindNames to bind "Distanz"-measurement points to an Oracle database query.
*
* @return {BindParameters} An object where each key is a string in the format `messstelleSued{index}`
*                          and the value is a corresponding measurement point from the "Süd" region.
*/
function distanzstellenSuedParams() {
	const messstellenSued = REGIONS_WITH_BORDERS_DISTANZ.Süd;
	return Object.fromEntries(messstellenSued.map((messstelle, index) => [makeParameterName$1(index), messstelle]));
}
var paramPrefix = "messstelleSued";
function makeParameterName(index) {
	return `${paramPrefix}${index}`;
}
/**
* Generates a comma-separated string of placeholder names for the "Süd" region measurement points.
* Each placeholder name is prefixed with a colon (":") and follows the pattern "messstelleSued{index}"
* where {index} is the position of the measurement point within the region.
*
* The result is a string of placeholder names for the "Süd" region measurement points, separated by commas,
* and is used in an Oracle database query to bind measurement points.
*
* Used together with messstellenSuedParams to bind measurement points to an Oracle database query.
*
* @return {string} A string of placeholder names for the "Süd" region measurement points, separated by commas.
*/
function messstellenSuedBindNames() {
	return REGIONS_WITH_BORDERS.Süd.map((_, index) => makeParameterName(index)).map((name) => `:${name}`).join(", ");
}
/**
* Generates and returns a set of bind parameters for the "Süd" region's measurement points.
* These are used to bind measurement points to an Oracle database query.
*
* Used together with messstellenSuedBindNames to bind measurement points to an Oracle database query.
*
* @return {BindParameters} An object where each key is a string in the format `messstelleSued{index}`
*                          and the value is a corresponding measurement point from the "Süd" region.
*/
function messstellenSuedParams() {
	const messstellenSued = REGIONS_WITH_BORDERS.Süd;
	return Object.fromEntries(messstellenSued.map((messstelle, index) => [makeParameterName(index), messstelle]));
}
function makeBindNamesForArrayOfNumbers(arrayOfNumbers) {
	return arrayOfNumbers.map((_, index) => `:${index}`).join(", ");
}
var dbConfig = {
	user: process.env.DB_USER,
	password: process.env.DB_PASSWORD,
	connectString: process.env.DB_CONNECT_STRING
};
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
	async fetchNullwerteForMessstelle(Messstelle, messtyp) {
		let tableName;
		switch (messtyp) {
			case "DMS":
				tableName = "NullwerteDMS";
				break;
			case "SDM": tableName = "NullwerteSDM";
		}
		const sql = `SELECT *
                 FROM DMSSDM."${tableName}"
                 WHERE "Messstelle" = :1`;
		return (await this.queryStream(sql, [Messstelle]).next()).value;
	}
	async *fetchNullwerteMessungenForRangeAsStream(messstellenRangeWithRegion, reducedColumns = true) {
		const { messtyp, von, bis, region } = messstellenRangeWithRegion;
		if (import_lodash.default.isNil(von) || import_lodash.default.isNil(bis) || import_lodash.default.isNil(messtyp) || import_lodash.default.isNil(region)) return;
		const wandstaerke = messtyp === "DMS" ? "Wandstärke DMS" : "Wandstärke SDM";
		const tableName = messtyp === "DMS" ? "NullwerteDMS" : "NullwerteSDM";
		const leftJoinWandstaerke = reducedColumns ? "" : `LEFT JOIN DMSSDM."Wandstaerken" ws ON nw."Messstelle" = ws."Messstelle"`;
		const selectExpression = reducedColumns ? `SELECT nw."Messstelle", nw."Messdatum", nw."Mess-Anlass", nw."Bemerkungen" ` : `SELECT nw.*, ws."${wandstaerke}" as "Wandstaerke"`;
		let params = {
			lower: von,
			upper: bis
		};
		let sqlWhere = `WHERE nw."Messstelle" BETWEEN :lower AND :upper`;
		switch (region) {
			case "West":
				params = {
					...params,
					...messstellenSuedParams()
				};
				sqlWhere += `\nAND nw."Messstelle" NOT IN (${messstellenSuedBindNames()})`;
				break;
			case "Süd":
				params = {
					...params,
					...messstellenSuedParams()
				};
				sqlWhere += `\nAND nw."Messstelle" IN (${messstellenSuedBindNames()})`;
		}
		const sql = `
      ${selectExpression}
      FROM DMSSDM."${tableName}" nw
      ${leftJoinWandstaerke}       
      ${sqlWhere}
      order by nw."Messstelle" asc, nw."Messdatum" asc
    `;
		const stream = this.queryStream(sql, params, false);
		if (stream) yield* stream;
	}
	async *fetchProtokollMessungenForRangeAsStream(messstellenRangeWithRegionAndFromDate, reducedColumns) {
		const { messtyp, von, bis, fromDate, region } = messstellenRangeWithRegionAndFromDate;
		if (import_lodash.default.isNil(von) || import_lodash.default.isNil(bis) || import_lodash.default.isNil(messtyp) || import_lodash.default.isNil(region)) return;
		let tableName;
		switch (messtyp) {
			case "DMS":
				tableName = "ProtokollDMS";
				break;
			case "SDM":
				tableName = "ProtokollSDM";
				break;
			default: throw new Error(`Unknown messtyp: ${messtyp}`);
		}
		let sqlWhere = `WHERE "Messstelle" BETWEEN :lower AND :upper`;
		let params = {
			lower: von,
			upper: bis
		};
		if (fromDate) {
			sqlWhere += `\nAND "MessdatumUhrzeit" >= :fromDate`;
			const fromDateForQuery = new Date(fromDate);
			params = {
				...params,
				fromDate: fromDateForQuery
			};
		}
		switch (region) {
			case "West":
				params = {
					...params,
					...messstellenSuedParams()
				};
				sqlWhere += `\n  AND "Messstelle" NOT IN (${messstellenSuedBindNames()})`;
				break;
			case "Süd":
				params = {
					...params,
					...messstellenSuedParams()
				};
				sqlWhere += `\n  AND "Messstelle" IN (${messstellenSuedBindNames()})`;
		}
		const sql = `
      -- 
      ${reducedColumns ? `SELECT "Messstelle", "MessdatumUhrzeit", "Mess-Anlass", "Bemerkungen"` : `SELECT *`}
      FROM DMSSDM."${tableName}"
      ${sqlWhere}
      order by "Messstelle" asc, "MessdatumUhrzeit" asc
    `;
		const stream = this.queryStream(sql, params, false);
		if (stream) yield* stream;
	}
	async *fetchProtokollDMSForMessungen(forMessungen = []) {
		const [sqlWhere, bindParams] = makeWhereExpressionForMessungen(forMessungen);
		const sql = `
      SELECT *
      FROM DMSSDM."ProtokollDMS" ${sqlWhere}
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;
		const stream = this.queryStream(sql, bindParams);
		if (stream) yield* stream;
	}
	async *fetchProtokollForMessung(messung, messtyp) {
		const tableName = messtyp === "DMS" ? "ProtokollDMS" : "ProtokollSDM";
		const sql = `
      WITH CurrentTable AS (SELECT *
                            FROM DMSSDM."${tableName}"
                            WHERE "Messstelle" = :Messstelle
                              AND "MessdatumUhrzeit" = :MessdatumUhrzeit),
           PredecessorTable AS (SELECT *
                                FROM DMSSDM."${tableName}"
                                WHERE (
                                        "Messstelle" = :Messstelle
                                          AND "MessdatumUhrzeit" < :MessdatumUhrzeit
                                        )
                                ORDER BY "Messstelle" DESC, "MessdatumUhrzeit"
                                                      DESC -- todo; remove obsolete 'BY "Messstelle" DESC'
                                  FETCH FIRST 1 ROW ONLY)
      SELECT *
      FROM CurrentTable
      UNION ALL
      SELECT *
      FROM PredecessorTable
      ORDER BY "Messstelle", "MessdatumUhrzeit" -- todo; remove obsolete 'BY "Messstelle"'
    `;
		const [Messstelle, MessdatumUhrzeit] = messung;
		const params = {
			Messstelle,
			MessdatumUhrzeit
		};
		const stream = this.queryStream(sql, params);
		if (stream) yield* stream;
	}
	async *fetchLatestProtokollForMessstelle(messstelle, messtyp) {
		let tableName;
		switch (messtyp) {
			case "DMS":
				tableName = "ProtokollDMS";
				break;
			case "SDM": tableName = "ProtokollSDM";
		}
		const sql = `
      SELECT *
      FROM DMSSDM."${tableName}"
      WHERE "Messstelle" = :messstelle
      ORDER BY "MessdatumUhrzeit" DESC
        FETCH FIRST 1 ROW ONLY
    `;
		const params = { messstelle };
		const stream = this.queryStream(sql, params);
		if (stream) yield* stream;
	}
	async *fetchProtokollDMSForMessstellen(forMessstellen = []) {
		const [sqlWhere, bindParams] = makeWhereExpressionForMessstellen(forMessstellen);
		const sql = `
      SELECT *
      FROM DMSSDM."ProtokollDMS" ${sqlWhere}
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;
		const stream = this.queryStream(sql, bindParams);
		if (stream) yield* stream;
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
		const stream = this.queryStream(`
      SELECT "Messstelle", "MessdatumUhrzeit"
      FROM DMSSDM."ProtokollDMS"
      order by "Messstelle", "MessdatumUhrzeit"
    `, [], true);
		if (stream) yield* stream;
	}
	async fetchNullwerteMessstellenForRegionFromDb(messtyp, region) {
		const [lower, upper] = firstAndLast(REGIONS_WITH_BORDERS[region]);
		let params = {
			upper,
			lower
		};
		let sqlWhere = `WHERE "Messstelle" BETWEEN :lower AND :upper`;
		switch (region) {
			case "West":
				params = {
					...params,
					...messstellenSuedParams()
				};
				sqlWhere += `\n  AND "Messstelle" NOT IN (${messstellenSuedBindNames()})`;
				break;
			case "Süd":
				params = {
					...params,
					...messstellenSuedParams()
				};
				sqlWhere += `\n  AND "Messstelle" IN (${messstellenSuedBindNames()})`;
		}
		const sql = `
      SELECT DISTINCT("Messstelle")
      FROM DMSSDM."${messtyp === "DMS" ? "NullwerteDMS" : "NullwerteSDM"}" ${sqlWhere}
      ORDER BY "Messstelle"
    `;
		const iterable = this.queryStream(sql, params, true);
		const stream = from(iterable).pipe(map(([num]) => num));
		return toArray(stream);
	}
	async fetchNullwerteDistanzstellenForRegionFromDb(region) {
		const [lower, upper] = firstAndLast(REGIONS_WITH_BORDERS_DISTANZ[region]);
		let params = {
			lower,
			upper
		};
		let sqlWhere = `WHERE TRIM("Messstelle") BETWEEN :lower AND :upper`;
		switch (region) {
			case "West":
				params = {
					...params,
					...distanzstellenSuedParams()
				};
				sqlWhere += `\nAND TRIM("Messstelle") NOT IN (${distanzstellenSuedBindNames()})`;
				break;
			case "Süd":
				params = {
					...params,
					...distanzstellenSuedParams()
				};
				sqlWhere += `\nAND TRIM("Messstelle") IN (${distanzstellenSuedBindNames()})`;
		}
		const sql = `
      SELECT DISTINCT(TRIM("Messstelle"))
      FROM DMSSDM."DistanzNullwerte" ${sqlWhere}
      ORDER BY TRIM("Messstelle")
    `;
		const iterable = this.queryStream(sql, params, true);
		const stream = from(iterable).pipe(map(([num]) => num));
		return toArray(stream);
	}
	async *fetchNullwerteDistanzForRangeAsStream(distanzstellenRangeWithRegion) {
		const { von, bis, region } = distanzstellenRangeWithRegion;
		if (import_lodash.default.isNil(von) || import_lodash.default.isNil(bis) || import_lodash.default.isNil(region)) return;
		let sqlWhere = `WHERE TRIM(DNW."Messstelle") BETWEEN :lower AND :upper`;
		let params = {
			lower: von,
			upper: bis
		};
		switch (region) {
			case "West":
				params = {
					...params,
					...distanzstellenSuedParams()
				};
				sqlWhere += `\nAND TRIM(DNW."Messstelle") NOT IN (${distanzstellenSuedBindNames()})`;
				break;
			case "Süd":
				params = {
					...params,
					...distanzstellenSuedParams()
				};
				sqlWhere += `\nAND TRIM(DNW."Messstelle") IN (${distanzstellenSuedBindNames()})`;
		}
		const sql = `
      SELECT TRIM(DNW."Messstelle") as "Messstelle",
             DNW."Datum",
             DNW."zul Delta Minus",
             DNW."zul Delta Plus",
             DNW."Distanzmessung",
             DNW."Bemerkungen",
             BERG."Kilometer"
      FROM DMSSDM."DistanzNullwerte" DNW
             LEFT OUTER JOIN DMSSDM."Bergsenkungen" BERG
                             ON TRIM(BERG."Distanzmeßstelle") = TRIM(DNW."Messstelle")
        ${sqlWhere}
      ORDER BY TRIM (DNW."Messstelle"), DNW."Datum"
    `;
		const stream = this.queryStream(sql, params, false);
		if (stream) yield* stream;
	}
	async *fetchMesswerteDistanzForRangeAsStream(distanzstellenRangeWithRegionAndFromDate) {
		const { von, bis, fromDate, region } = distanzstellenRangeWithRegionAndFromDate;
		if (import_lodash.default.isNil(von) || import_lodash.default.isNil(bis) || import_lodash.default.isNil(region)) return;
		let sqlWhere = `WHERE DM_CLEAN."Messstelle" BETWEEN :lower AND :upper`;
		let params = {
			lower: von,
			upper: bis
		};
		switch (region) {
			case "West":
				sqlWhere += `\n AND DM_CLEAN."Messstelle" NOT IN (${distanzstellenSuedBindNames()})`;
				params = {
					...params,
					...distanzstellenSuedParams()
				};
				break;
			case "Süd":
				sqlWhere += `\n AND DM_CLEAN."Messstelle" IN (${distanzstellenSuedBindNames()})`;
				params = {
					...params,
					...distanzstellenSuedParams()
				};
		}
		if (fromDate) {
			const fromDateForQuery = new Date(fromDate);
			sqlWhere += `\n AND DM_CLEAN."Datum" >= :fromDate`;
			params = {
				...params,
				fromDate: fromDateForQuery
			};
		}
		const sql = `
      WITH DM_CLEAN AS (SELECT TRIM("Messstelle") AS "Messstelle",
                               "Datum",
                               "Distanzmessung",
                               "Bemerkungen"
                        FROM DMSSDM."DistanzMesswerte"),
           SUB_BERGSENKUNGEN_CLEAN AS (SELECT "Kilometer",
                                              -- OLD: TRIM("MstBezeichnung_Distanz") AS "MstBezeichnung_Distanz",
                                              TRIM("Distanzmeßstelle") AS "MstBezeichnung_Distanz",
                                              "Distanz Weginformation" AS "Weg"
                                       FROM DMSSDM."Bergsenkungen")
      SELECT DM_CLEAN."Messstelle",
             DM_CLEAN."Datum",
             DM_CLEAN."Distanzmessung",
             DM_CLEAN."Bemerkungen",
             SUB_BERGSENKUNGEN_CLEAN."Kilometer",
             SUB_BERGSENKUNGEN_CLEAN."Weg",
             NW."NullwertDatum",
             NW."nullwertDistanzMessungM",
             NW."zulDeltaMinusMm",
             NW."zulDeltaPlusMm"
      FROM DM_CLEAN
             LEFT JOIN SUB_BERGSENKUNGEN_CLEAN
                       ON SUB_BERGSENKUNGEN_CLEAN."MstBezeichnung_Distanz" = DM_CLEAN."Messstelle"
             LEFT JOIN LATERAL (
        SELECT "Datum"           AS "NullwertDatum",
               "Distanzmessung"  as "nullwertDistanzMessungM",
               "zul Delta Minus" as "zulDeltaMinusMm",
               "zul Delta Plus"  as "zulDeltaPlusMm"
        FROM DMSSDM."DistanzNullwerte" NW_Inner
        WHERE TRIM(NW_Inner."Messstelle") = DM_CLEAN."Messstelle"
          AND NW_Inner."Datum" <= DM_CLEAN."Datum"
        ORDER BY NW_Inner."Datum" DESC
          FETCH FIRST 1 ROW ONLY
          ) NW ON 1 = 1
        ${sqlWhere}
      ORDER BY DM_CLEAN."Messstelle", DM_CLEAN."Datum";
    `;
		try {
			const stream = this.queryStream(sql, params, false);
			if (stream) yield* stream;
		} catch (error) {
			console.error("Error fetching data:", error);
		}
	}
	async fetchProtokollMessstellenForRegionFromDb(messtyp, region) {
		const [lower, upper] = firstAndLast(REGIONS_WITH_BORDERS[region]);
		let params = {
			upper,
			lower
		};
		let sqlWhere = `WHERE "Messstelle" BETWEEN :lower AND :upper`;
		switch (region) {
			case "West":
				params = {
					...params,
					...messstellenSuedParams()
				};
				sqlWhere += `\n  AND "Messstelle" NOT IN (${messstellenSuedBindNames()})`;
				break;
			case "Süd":
				params = {
					...params,
					...messstellenSuedParams()
				};
				sqlWhere += `\n  AND "Messstelle" IN (${messstellenSuedBindNames()})`;
		}
		const sql = `
      SELECT DISTINCT("Messstelle")
      FROM DMSSDM."${messtyp === "DMS" ? "ProtokollDMS" : "ProtokollSDM"}" ${sqlWhere}
      ORDER BY "Messstelle";
    `;
		const iterable = this.queryStream(sql, params, true);
		const stream = from(iterable).pipe(map(([num]) => num));
		return toArray(stream);
	}
	async fetchMessungenFromDb(messtyp, messstelle) {
		if (messtyp === null || messtyp === void 0 || messstelle === null || messstelle === void 0) return [];
		const sql = `
      SELECT "Messstelle", "MessdatumUhrzeit"
      FROM DMSSDM."${messtyp === "DMS" ? "ProtokollDMS" : "ProtokollSDM"}"
      where "Messstelle" = :messstelle
      order by "MessdatumUhrzeit" asc
    `;
		const stream = this.queryStream(sql, { messstelle }, true);
		return toArray(from(stream));
	}
	async fetchMesswerteDistanzstellenForRegionFromDb(region) {
		const [lower, upper] = firstAndLast(REGIONS_WITH_BORDERS_DISTANZ[region]);
		let params = {
			lower,
			upper
		};
		let sqlWhere = `WHERE TRIM("Messstelle") BETWEEN :lower AND :upper`;
		switch (region) {
			case "West":
				params = {
					...params,
					...distanzstellenSuedParams()
				};
				sqlWhere += `\nAND TRIM("Messstelle") NOT IN (${distanzstellenSuedBindNames()})`;
				break;
			case "Süd":
				params = {
					...params,
					...distanzstellenSuedParams()
				};
				sqlWhere += `\nAND TRIM("Messstelle") IN (${distanzstellenSuedBindNames()})`;
		}
		const sql = `
      SELECT DISTINCT(TRIM("Messstelle"))
      FROM DMSSDM."DistanzMesswerte" ${sqlWhere}
      ORDER BY TRIM("Messstelle")
    `;
		const iterable = this.queryStream(sql, params, true);
		const stream = from(iterable).pipe(map(([num]) => num));
		return toArray(stream);
	}
	async fetch_SDM_DMS_WeginformationBefore(messstelle) {
		const stream = this.queryStream(`
      SELECT "SDM DMS Weginformation"
      FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
      WHERE "Kilometer" < (SELECT MIN("Kilometer")
                           FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
                           WHERE "Messstelle_Zahl_DMS_SDM" = :messstelle)
      ORDER BY "Kilometer" DESC
        FETCH FIRST 1 ROW ONLY;
    `, { messstelle }, true);
		return `(vor ${messstelle}:) ${(await toArray(from(stream)))?.[0]?.[0] ?? "---"}`;
	}
	async fetch_SDM_DMS_WeginformationBetween(messstelleA, messstelleB) {
		const stream = this.queryStream(`
      SELECT "SDM DMS Weginformation"
      FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
      WHERE "Kilometer" >= (SELECT MIN("Kilometer")
                            FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
                            WHERE "Messstelle_Zahl_DMS_SDM" = :messstelleA)
        AND "Kilometer" <= (SELECT MAX("Kilometer")
                            FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
                            WHERE "Messstelle_Zahl_DMS_SDM" = :messstelleB)
        -- Filter out NULLs and empty strings
        AND "SDM DMS Weginformation" IS NOT NULL
        AND LENGTH(TRIM("SDM DMS Weginformation")) > 0
      ORDER BY "Kilometer";
    `, {
			messstelleA,
			messstelleB
		}, true);
		return `(zwischen ${messstelleA} und ${messstelleB}:) ${(await toArray(from(stream))).map((subList) => subList[0]).join(" | ") || "---"}`;
	}
	async fetch_SDM_DMS_WeginformationAfter(messstelle) {
		const stream = this.queryStream(`
      SELECT "SDM DMS Weginformation"
      FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
      WHERE "Kilometer" > (SELECT MAX("Kilometer")
                           FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
                           WHERE "Messstelle_Zahl_DMS_SDM" = :messstelle)
      ORDER BY "Kilometer" ASC
        FETCH FIRST 1 ROW ONLY;
    `, { messstelle }, true);
		return `(nach ${messstelle}:) ${(await toArray(from(stream)))?.[0]?.[0] ?? "---"}`;
	}
	async fetchLaengsdehnungenAndNullwertLaengsdehnungenFromProtokollDMS(messstelle, messdatumUhrzeit) {
		const stream = this.queryStream(`
      SELECT "Laengsdehnung1",
             "Laengsdehnung2",
             "Laengsdehnung3",
             "Laengsdehnung4",
             "NullwertLaengsdehnung1",
             "NullwertLaengsdehnung2",
             "NullwertLaengsdehnung3",
             "NullwertLaengsdehnung4"
      FROM DMSSDM."ProtokollDMS" pd
      WHERE pd."Messstelle" = :messstelle
        AND TRUNC(pd."MessdatumUhrzeit") = TRUNC(:messdatumUhrzeit)
    `, {
			messstelle,
			messdatumUhrzeit
		}, false);
		const result = (await toArray(from(stream)))[0] || null;
		if (result === null) return null;
		return {
			laengsdehnungen: [
				result.Laengsdehnung1,
				result.Laengsdehnung2,
				result.Laengsdehnung3,
				result.Laengsdehnung4
			],
			nullwertLaengsdehnungen: [
				result.NullwertLaengsdehnung1,
				result.NullwertLaengsdehnung2,
				result.NullwertLaengsdehnung3,
				result.NullwertLaengsdehnung4
			]
		};
	}
	async fetchB2AndNullwerteB2FromProtokollSDM(messstelle, messdatumUhrzeit) {
		const stream = this.queryStream(`
      SELECT "B2_A",
             "B2_B",
             "B2_C",
             "B2_D",
             "NullwertB2_A",
             "NullwertB2_B",
             "NullwertB2_C",
             "NullwertB2_D"
      FROM DMSSDM."ProtokollSDM" ps
      WHERE ps."Messstelle" = :messstelle
        AND TRUNC(ps."MessdatumUhrzeit") = TRUNC(:messdatumUhrzeit)
    `, {
			messstelle,
			messdatumUhrzeit
		}, false);
		const result = (await toArray(from(stream)))[0] || null;
		if (result === null) return null;
		return {
			B2: {
				A: result.B2_A,
				B: result.B2_B,
				C: result.B2_C,
				D: result.B2_D
			},
			nullwerteB2: {
				A: result.NullwertB2_A,
				B: result.NullwertB2_B,
				C: result.NullwertB2_C,
				D: result.NullwertB2_D
			}
		};
	}
	async selectMessstellenWithNullwerteDMSRecords(messstellen) {
		if (messstellen.length === 0) return /* @__PURE__ */ new Set();
		const params = messstellen;
		const sql = `
      SELECT "Messstelle"
      FROM DMSSDM."NullwerteDMS" ${`WHERE "Messstelle" IN (${makeBindNamesForArrayOfNumbers(messstellen)})`};
    `;
		const stream = from(this.queryStream(sql, params, true)).pipe(map(([messstelle]) => messstelle));
		const rawResult = await toArray(from(stream));
		return new Set(rawResult);
	}
	async selectDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(messungSelectData) {
		const { Messstelle, MessdatumUhrzeit } = messungSelectData;
		const params = {
			Messstelle,
			MessdatumUhrzeit
		};
		const stream = this.queryStream(`
      SELECT * FROM DMSSDM."ProtokollDMS"
      WHERE "Messstelle" = :Messstelle
      and TRUNC("MessdatumUhrzeit", 'MI') = TRUNC(:MessdatumUhrzeit, 'MI')  -- truncate a TIMESTAMP down to the minute ('MI').
    `, params, false);
		return (await toArray(from(stream)))[0] ?? null;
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
