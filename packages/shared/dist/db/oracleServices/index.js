"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OracleService = void 0;
exports.getDbConnection = getDbConnection;
const arrays_1 = require("@packages/shared/common/utils/arrays");
const distanzstellenSued_1 = require("@packages/shared/db/oracleServices/utils/distanzstellenSued");
const messstellenSued_1 = require("@packages/shared/db/oracleServices/utils/messstellenSued");
const parameterNames_1 = require("@packages/shared/db/oracleServices/utils/parameterNames");
const asynciterable_1 = require("ix/asynciterable");
const operators_1 = require("ix/asynciterable/operators");
const lodash_1 = __importDefault(require("lodash"));
const oracledb_1 = __importDefault(require("oracledb"));
const regions_1 = require("../../common/constants/regions");
const basicDbService_1 = require("../basicDbService");
const dbConfig_1 = require("./dbConfig");
const pool_1 = require("./pool");
// Set the following so CLOBs are returned as strings.
// IMPORTANT because otherwise we get Buffer objects which cannot be converted to JSON,
// which is essential for frondend-backend communication, and which otherwise leads to server errors.
oracledb_1.default.fetchAsString = [oracledb_1.default.CLOB];
async function _getDbConnectionOLD() {
    // for testing: drop-in replacement for getDbConnection() (see below)
    return await oracledb_1.default.getConnection(dbConfig_1.dbConfig);
}
async function getDbConnection() {
    const pool = await (0, pool_1.getDbPool)();
    try {
        return await pool.getConnection();
    }
    catch (err) {
        console.error("Error getting Oracle connection:", err);
        throw err;
    }
}
// public
/**
 * Stellt eine Verbindung zur Oracle-Datenbank her.
 */
class OracleService extends basicDbService_1.BasicDbService {
    constructor() {
        super(...arguments);
        this.connection = null;
    }
    async ensureDb() {
        if (!this.connection) {
            this.connection = await getDbConnection();
        }
        if (!this.connection) {
            throw new Error("Database connection not established");
        }
    }
    async *queryStream(sql, bindParams = [], resultAsArray = false) {
        await this.ensureDb();
        const result = this.connection?.queryStream(sql, bindParams, {
            outFormat: resultAsArray
                ? oracledb_1.default.OUT_FORMAT_ARRAY
                : oracledb_1.default.OUT_FORMAT_OBJECT,
        });
        if (result) {
            yield* result;
        }
    }
    async close() {
        if (this.connection) {
            await this.connection.close();
            this.connection = null;
        }
        await (0, pool_1.closePool)();
    }
    async fetchNullwerteForMessstelle(Messstelle, messtyp) {
        let tableName;
        switch (messtyp) {
            case "DMS":
                tableName = "NullwerteDMS";
                break;
            case "SDM":
                tableName = "NullwerteSDM";
                break;
        }
        const sql = `SELECT *
                 FROM DMSSDM."${tableName}"
                 WHERE "Messstelle" = :1`;
        const stream = this.queryStream(sql, [Messstelle]);
        const result = await stream.next();
        return result.value;
    }
    // DMS
    async *fetchNullwerteMessungenForRangeAsStream(messstellenRangeWithRegion, reducedColumns = true) {
        const { messtyp, von, bis, region } = messstellenRangeWithRegion;
        if (lodash_1.default.isNil(von) || lodash_1.default.isNil(bis) || lodash_1.default.isNil(messtyp) || lodash_1.default.isNil(region)) {
            return; // without yield
        }
        const wandstaerke = messtyp === "DMS" ? "Wandstärke DMS" : "Wandstärke SDM";
        const tableName = messtyp === "DMS" ? "NullwerteDMS" : "NullwerteSDM";
        const leftJoinWandstaerke = reducedColumns
            ? ""
            : `LEFT JOIN DMSSDM."Wandstaerken" ws ON nw."Messstelle" = ws."Messstelle"`;
        const selectExpression = reducedColumns
            ? `SELECT nw."Messstelle", nw."Messdatum", nw."Mess-Anlass", nw."Bemerkungen" `
            : `SELECT nw.*, ws."${wandstaerke}" as "Wandstaerke"`;
        let params = { lower: von, upper: bis };
        let sqlWhere = `WHERE nw."Messstelle" BETWEEN :lower AND :upper`;
        switch (region) {
            case "West": {
                params = { ...params, ...(0, messstellenSued_1.messstellenSuedParams)() };
                sqlWhere += `\nAND nw."Messstelle" NOT IN (${(0, messstellenSued_1.messstellenSuedBindNames)()})`;
                break;
            }
            case "Süd": {
                params = { ...params, ...(0, messstellenSued_1.messstellenSuedParams)() };
                sqlWhere += `\nAND nw."Messstelle" IN (${(0, messstellenSued_1.messstellenSuedBindNames)()})`;
                break;
            }
            case "Nord":
            case "Homberg":
                // do nothing
                break;
        }
        const sql = `
      ${selectExpression}
      FROM DMSSDM."${tableName}" nw
      ${leftJoinWandstaerke}       
      ${sqlWhere}
      order by nw."Messstelle" asc, nw."Messdatum" asc
    `;
        const stream = this.queryStream(sql, params, false);
        if (stream) {
            yield* stream;
        }
    }
    async *fetchProtokollMessungenForRangeAsStream(messstellenRangeWithRegionAndFromDate, reducedColumns) {
        const { messtyp, von, bis, fromDate, region } = messstellenRangeWithRegionAndFromDate;
        if (lodash_1.default.isNil(von) ||
            lodash_1.default.isNil(bis) ||
            lodash_1.default.isNil(messtyp) ||
            lodash_1.default.isNil(region)
        // fromDate may be null/undefined
        ) {
            return;
        }
        let tableName;
        switch (messtyp) {
            case "DMS":
                tableName = "ProtokollDMS";
                break;
            case "SDM":
                tableName = "ProtokollSDM";
                break;
            default:
                throw new Error(`Unknown messtyp: ${messtyp}`);
        }
        let sqlWhere = `WHERE "Messstelle" BETWEEN :lower AND :upper`;
        let params = { lower: von, upper: bis };
        if (fromDate) {
            sqlWhere += `\nAND "MessdatumUhrzeit" >= :fromDate`;
            const fromDateForQuery = new Date(fromDate);
            params = { ...params, fromDate: fromDateForQuery };
        }
        switch (region) {
            case "West": {
                params = { ...params, ...(0, messstellenSued_1.messstellenSuedParams)() };
                sqlWhere += `\n  AND "Messstelle" NOT IN (${(0, messstellenSued_1.messstellenSuedBindNames)()})`;
                break;
            }
            case "Süd": {
                params = { ...params, ...(0, messstellenSued_1.messstellenSuedParams)() };
                sqlWhere += `\n  AND "Messstelle" IN (${(0, messstellenSued_1.messstellenSuedBindNames)()})`;
                break;
            }
            case "Nord":
            case "Homberg":
                // do nothing
                break;
        }
        const selectExpression = reducedColumns
            ? `SELECT "Messstelle", "MessdatumUhrzeit", "Mess-Anlass", "Bemerkungen"`
            : `SELECT *`;
        const sql = `
      -- 
      ${selectExpression}
      FROM DMSSDM."${tableName}"
      ${sqlWhere}
      order by "Messstelle" asc, "MessdatumUhrzeit" asc
    `;
        const stream = this.queryStream(sql, params, false);
        if (stream) {
            yield* stream;
        }
    }
    async *fetchProtokollDMSForMessungen(forMessungen = []) {
        const [sqlWhere, bindParams] = makeWhereExpressionForMessungen(forMessungen);
        const sql = `
      SELECT *
      FROM DMSSDM."ProtokollDMS" ${sqlWhere}
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;
        const stream = this.queryStream(sql, bindParams);
        if (stream) {
            yield* stream;
        }
    }
    async *fetchProtokollForMessung(messung, messtyp) {
        // returns the ProtokollDMS selected by the "messungPair" parameter,
        //  together with its predecessor for the same Messstelle (measurement point), if available,
        //  Predecessor = "Letzte Messung" (previous measurement point)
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
            MessdatumUhrzeit,
        };
        const stream = this.queryStream(sql, params);
        if (stream) {
            yield* stream;
        }
    }
    async *fetchLatestProtokollForMessstelle(messstelle, messtyp) {
        // yields the latest (ProtokollDMSOriginal | BasicProtokollSDMOriginal) for messstelle,
        let tableName;
        switch (messtyp) {
            case "DMS":
                tableName = "ProtokollDMS";
                break;
            case "SDM":
                tableName = "ProtokollSDM";
                break;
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
        if (stream) {
            yield* stream;
        }
    }
    async *fetchProtokollDMSForMessstellen(forMessstellen = []) {
        const [sqlWhere, bindParams] = makeWhereExpressionForMessstellen(forMessstellen);
        const sql = `
      SELECT *
      FROM DMSSDM."ProtokollDMS" ${sqlWhere}
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;
        const stream = this.queryStream(sql, bindParams);
        if (stream) {
            yield* stream;
        }
    }
    async *fetchProtokollSDM() {
        const sql = `
      SELECT *
      FROM DMSSDM."ProtokollSDM"
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;
        const stream = this.queryStream(sql);
        if (stream) {
            yield* stream;
        }
    }
    async *fetchAllDmsMessungenFromDb() {
        const sql = `
      SELECT "Messstelle", "MessdatumUhrzeit"
      FROM DMSSDM."ProtokollDMS"
      order by "Messstelle", "MessdatumUhrzeit"
    `;
        const stream = this.queryStream(sql, [], true);
        if (stream) {
            yield* stream;
        }
    }
    async fetchNullwerteMessstellenForRegionFromDb(messtyp, region) {
        const [lower, upper] = (0, arrays_1.firstAndLast)(regions_1.REGIONS_WITH_BORDERS[region]);
        let params = { upper, lower };
        let sqlWhere = `WHERE "Messstelle" BETWEEN :lower AND :upper`;
        switch (region) {
            case "West": {
                params = { ...params, ...(0, messstellenSued_1.messstellenSuedParams)() };
                sqlWhere += `\n  AND "Messstelle" NOT IN (${(0, messstellenSued_1.messstellenSuedBindNames)()})`;
                break;
            }
            case "Süd": {
                params = { ...params, ...(0, messstellenSued_1.messstellenSuedParams)() };
                sqlWhere += `\n  AND "Messstelle" IN (${(0, messstellenSued_1.messstellenSuedBindNames)()})`;
                break;
            }
            case "Nord":
            case "Homberg":
                // do nothing
                break;
        }
        const tableName = messtyp === "DMS" ? "NullwerteDMS" : "NullwerteSDM"; // TODO: switch(){} with throw Error
        const sql = `
      SELECT DISTINCT("Messstelle")
      FROM DMSSDM."${tableName}" ${sqlWhere}
      ORDER BY "Messstelle"
    `;
        const iterable = this.queryStream(sql, params, true);
        const stream = (0, asynciterable_1.from)(iterable).pipe((0, operators_1.map)(([num]) => num));
        return (0, asynciterable_1.toArray)(stream);
    }
    async fetchNullwerteDistanzstellenForRegionFromDb(region) {
        const [lower, upper] = (0, arrays_1.firstAndLast)(regions_1.REGIONS_WITH_BORDERS_DISTANZ[region]);
        let params = { lower, upper };
        let sqlWhere = `WHERE TRIM("Messstelle") BETWEEN :lower AND :upper`;
        switch (region) {
            case "West": {
                params = { ...params, ...(0, distanzstellenSued_1.distanzstellenSuedParams)() };
                sqlWhere += `\nAND TRIM("Messstelle") NOT IN (${(0, distanzstellenSued_1.distanzstellenSuedBindNames)()})`;
                break;
            }
            case "Süd": {
                params = { ...params, ...(0, distanzstellenSued_1.distanzstellenSuedParams)() };
                sqlWhere += `\nAND TRIM("Messstelle") IN (${(0, distanzstellenSued_1.distanzstellenSuedBindNames)()})`;
                break;
            }
            case "Nord":
            case "Homberg":
                // do nothing
                break;
        }
        const sql = `
      SELECT DISTINCT(TRIM("Messstelle"))
      FROM DMSSDM."DistanzNullwerte" ${sqlWhere}
      ORDER BY TRIM("Messstelle")
    `;
        const iterable = this.queryStream(sql, params, true);
        const stream = (0, asynciterable_1.from)(iterable).pipe((0, operators_1.map)(([num]) => num));
        return (0, asynciterable_1.toArray)(stream);
    }
    async *fetchNullwerteDistanzForRangeAsStream(distanzstellenRangeWithRegion) {
        const { von, bis, region } = distanzstellenRangeWithRegion;
        if (lodash_1.default.isNil(von) || lodash_1.default.isNil(bis) || lodash_1.default.isNil(region)) {
            return; // without yield
        }
        let sqlWhere = `WHERE TRIM(DNW."Messstelle") BETWEEN :lower AND :upper`;
        let params = { lower: von, upper: bis };
        switch (region) {
            case "West": {
                params = { ...params, ...(0, distanzstellenSued_1.distanzstellenSuedParams)() };
                sqlWhere += `\nAND TRIM(DNW."Messstelle") NOT IN (${(0, distanzstellenSued_1.distanzstellenSuedBindNames)()})`;
                break;
            }
            case "Süd": {
                params = { ...params, ...(0, distanzstellenSued_1.distanzstellenSuedParams)() };
                sqlWhere += `\nAND TRIM(DNW."Messstelle") IN (${(0, distanzstellenSued_1.distanzstellenSuedBindNames)()})`;
                break;
            }
            case "Nord":
            case "Homberg":
                // do nothing
                break;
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
        if (stream) {
            yield* stream;
        }
    }
    async *fetchMesswerteDistanzForRangeAsStream(distanzstellenRangeWithRegionAndFromDate) {
        const { von, bis, fromDate, region } = distanzstellenRangeWithRegionAndFromDate;
        if (lodash_1.default.isNil(von) || lodash_1.default.isNil(bis) || lodash_1.default.isNil(region)) {
            return; // without yield
        }
        let sqlWhere = `WHERE DM_CLEAN."Messstelle" BETWEEN :lower AND :upper`;
        let params = { lower: von, upper: bis };
        switch (region) {
            case "West": {
                sqlWhere += `\n AND DM_CLEAN."Messstelle" NOT IN (${(0, distanzstellenSued_1.distanzstellenSuedBindNames)()})`;
                params = { ...params, ...(0, distanzstellenSued_1.distanzstellenSuedParams)() };
                break;
            }
            case "Süd": {
                sqlWhere += `\n AND DM_CLEAN."Messstelle" IN (${(0, distanzstellenSued_1.distanzstellenSuedBindNames)()})`;
                params = { ...params, ...(0, distanzstellenSued_1.distanzstellenSuedParams)() };
                break;
            }
            case "Nord":
            case "Homberg":
                // do nothing
                break;
        }
        if (fromDate) {
            const fromDateForQuery = new Date(fromDate);
            sqlWhere += `\n AND DM_CLEAN."Datum" >= :fromDate`;
            params = { ...params, fromDate: fromDateForQuery };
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
            if (stream) {
                yield* stream;
            }
        }
        catch (error) {
            console.error("Error fetching data:", error);
        }
    }
    async fetchProtokollMessstellenForRegionFromDb(messtyp, region) {
        const [lower, upper] = (0, arrays_1.firstAndLast)(regions_1.REGIONS_WITH_BORDERS[region]);
        let params = { upper, lower };
        let sqlWhere = `WHERE "Messstelle" BETWEEN :lower AND :upper`;
        switch (region) {
            case "West": {
                params = { ...params, ...(0, messstellenSued_1.messstellenSuedParams)() };
                sqlWhere += `\n  AND "Messstelle" NOT IN (${(0, messstellenSued_1.messstellenSuedBindNames)()})`;
                break;
            }
            case "Süd": {
                params = { ...params, ...(0, messstellenSued_1.messstellenSuedParams)() };
                sqlWhere += `\n  AND "Messstelle" IN (${(0, messstellenSued_1.messstellenSuedBindNames)()})`;
                break;
            }
            case "Nord":
            case "Homberg":
                // do nothing
                break;
        }
        const tableName = messtyp === "DMS" ? "ProtokollDMS" : "ProtokollSDM"; // TODO: switch(){} with throw Error
        const sql = `
      SELECT DISTINCT("Messstelle")
      FROM DMSSDM."${tableName}" ${sqlWhere}
      ORDER BY "Messstelle";
    `;
        const iterable = this.queryStream(sql, params, true);
        const stream = (0, asynciterable_1.from)(iterable).pipe((0, operators_1.map)(([num]) => num));
        return (0, asynciterable_1.toArray)(stream);
    }
    async fetchMessungenFromDb(messtyp, messstelle) {
        if (messtyp === null ||
            messtyp === undefined ||
            messstelle === null ||
            messstelle === undefined) {
            return [];
        }
        const tableName = messtyp === "DMS" ? "ProtokollDMS" : "ProtokollSDM"; // TODO: switch(){} with throw Error
        const sql = `
      SELECT "Messstelle", "MessdatumUhrzeit"
      FROM DMSSDM."${tableName}"
      where "Messstelle" = :messstelle
      order by "MessdatumUhrzeit" asc
    `;
        const stream = this.queryStream(sql, { messstelle }, true);
        return (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
    }
    async fetchMesswerteDistanzstellenForRegionFromDb(region) {
        const [lower, upper] = (0, arrays_1.firstAndLast)(regions_1.REGIONS_WITH_BORDERS_DISTANZ[region]);
        let params = { lower, upper };
        let sqlWhere = `WHERE TRIM("Messstelle") BETWEEN :lower AND :upper`;
        switch (region) {
            case "West": {
                params = { ...params, ...(0, distanzstellenSued_1.distanzstellenSuedParams)() };
                sqlWhere += `\nAND TRIM("Messstelle") NOT IN (${(0, distanzstellenSued_1.distanzstellenSuedBindNames)()})`;
                break;
            }
            case "Süd": {
                params = { ...params, ...(0, distanzstellenSued_1.distanzstellenSuedParams)() };
                sqlWhere += `\nAND TRIM("Messstelle") IN (${(0, distanzstellenSued_1.distanzstellenSuedBindNames)()})`;
                break;
            }
            case "Nord":
            case "Homberg":
                // do nothing
                break;
        }
        const sql = `
      SELECT DISTINCT(TRIM("Messstelle"))
      FROM DMSSDM."DistanzMesswerte" ${sqlWhere}
      ORDER BY TRIM("Messstelle")
    `;
        const iterable = this.queryStream(sql, params, true);
        const stream = (0, asynciterable_1.from)(iterable).pipe((0, operators_1.map)(([num]) => num));
        return (0, asynciterable_1.toArray)(stream);
    }
    async fetch_SDM_DMS_WeginformationBefore(messstelle) {
        // Passing `messstelle` as a string appears to be supported by the query.
        // This is acceptable here because `messstelle` is guaranteed to be either a number
        // or a string that correctly represents a numeric value, avoiding the need for explicit conversion.
        const sql = `
      SELECT "SDM DMS Weginformation"
      FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
      WHERE "Kilometer" < (SELECT MIN("Kilometer")
                           FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
                           WHERE "Messstelle_Zahl_DMS_SDM" = :messstelle)
      ORDER BY "Kilometer" DESC
        FETCH FIRST 1 ROW ONLY;
    `;
        const stream = this.queryStream(sql, { messstelle }, true);
        const result = await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
        return `(vor ${messstelle}:) ${result?.[0]?.[0] ?? "---"}`;
    }
    async fetch_SDM_DMS_WeginformationBetween(messstelleA, messstelleB) {
        // Passing `messstelleA` and `messstelleB` as strings appears to be supported by the query.
        // This is acceptable here because `messstelle` is guaranteed to be either a number
        // or a string that correctly represents a numeric value, avoiding the need for explicit conversion.
        const sql = `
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
    `;
        const stream = this.queryStream(sql, { messstelleA, messstelleB }, true);
        const result = await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
        // return (result?.[0]?.[0] ?? "---") + " (zwischen " + messstelleA + " und " + messstelleB + ")";
        const listOfStrings = result.map((subList) => subList[0]);
        return `(zwischen ${messstelleA} und ${messstelleB}:) ${listOfStrings.join(" | ") || "---"}`;
    }
    async fetch_SDM_DMS_WeginformationAfter(messstelle) {
        // Passing `messstelle` as a string appears to be supported by the query.
        // This is acceptable here because `messstelle` is guaranteed to be either a number
        // or a string that correctly represents a numeric value, avoiding the need for explicit conversion.
        const sql = `
      SELECT "SDM DMS Weginformation"
      FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
      WHERE "Kilometer" > (SELECT MAX("Kilometer")
                           FROM DMSSDM."StreckenInformationen_und_Bergsenkungen"
                           WHERE "Messstelle_Zahl_DMS_SDM" = :messstelle)
      ORDER BY "Kilometer" ASC
        FETCH FIRST 1 ROW ONLY;
    `;
        const stream = this.queryStream(sql, { messstelle }, true);
        const result = await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
        return `(nach ${messstelle}:) ${result?.[0]?.[0] ?? "---"}`;
    }
    async fetchLaengsdehnungenAndNullwertLaengsdehnungenFromProtokollDMS(messstelle, messdatumUhrzeit) {
        const sql = `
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
    `;
        const stream = this.queryStream(sql, { messstelle, messdatumUhrzeit }, false);
        const results = await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
        const result = results[0] || null;
        if (result === null) {
            return null;
        }
        const laengsdehnungen = [
            result.Laengsdehnung1,
            result.Laengsdehnung2,
            result.Laengsdehnung3,
            result.Laengsdehnung4,
        ];
        const nullwertLaengsdehnungen = [
            result.NullwertLaengsdehnung1,
            result.NullwertLaengsdehnung2,
            result.NullwertLaengsdehnung3,
            result.NullwertLaengsdehnung4,
        ];
        return {
            laengsdehnungen,
            nullwertLaengsdehnungen,
        };
    }
    async fetchB2AndNullwerteB2FromProtokollSDM(messstelle, messdatumUhrzeit) {
        const sql = `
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
    `;
        const stream = this.queryStream(sql, { messstelle, messdatumUhrzeit }, false);
        const results = await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
        const result = results[0] || null;
        if (result === null) {
            return null;
        }
        const B2 = {
            A: result.B2_A,
            B: result.B2_B,
            C: result.B2_C,
            D: result.B2_D,
        };
        const nullwerteB2 = {
            A: result.NullwertB2_A,
            B: result.NullwertB2_B,
            C: result.NullwertB2_C,
            D: result.NullwertB2_D,
        };
        return {
            B2,
            nullwerteB2,
        };
    }
    // Messkoffer queries
    async selectMessstellenWithNullwerteDMSRecords(messstellen) {
        if (messstellen.length === 0) {
            return new Set();
        }
        const params = messstellen;
        const sqlWhere = `WHERE "Messstelle" IN (${(0, parameterNames_1.makeBindNamesForArrayOfNumbers)(messstellen)})`;
        const sql = `
      SELECT "Messstelle"
      FROM DMSSDM."NullwerteDMS" ${sqlWhere};
    `;
        const stream = (0, asynciterable_1.from)(this.queryStream(sql, params, true)).pipe((0, operators_1.map)(([messstelle]) => messstelle));
        const rawResult = await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
        return new Set(rawResult);
    }
    async selectDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(messungSelectData) {
        const { Messstelle, MessdatumUhrzeit } = messungSelectData;
        const params = {
            Messstelle,
            MessdatumUhrzeit,
        };
        const sql = `
      SELECT * FROM DMSSDM."ProtokollDMS"
      WHERE "Messstelle" = :Messstelle
      and TRUNC("MessdatumUhrzeit", 'MI') = TRUNC(:MessdatumUhrzeit, 'MI')  -- truncate a TIMESTAMP down to the minute ('MI').
    `;
        // console.log("sql", sql);
        // console.log("params", params);
        const stream = this.queryStream(sql, params, false);
        const arrResults = await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
        return arrResults[0] ?? null;
    }
    saveMesskofferImportData(data) {
    }
}
exports.OracleService = OracleService;
// SQL expressions
const makeWhereExpressionForMessungen = (messungen) => {
    if (messungen.length === 0)
        return ["", []];
    const parameters = [];
    const conditions = [];
    messungen.forEach(([messstelle, datum], index) => {
        parameters.push(messstelle);
        parameters.push(datum);
        // Oracle uses :1 :2 etc. for positional binds if passed as an array
        const p1 = index * 2 + 1;
        const p2 = index * 2 + 2;
        conditions.push(`("Messstelle" = :${p1} AND "MessdatumUhrzeit" = :${p2})`);
    });
    const resultingCondition = `WHERE ${conditions.join(" OR ")}`;
    return [resultingCondition, parameters];
};
const makeWhereExpressionForMessstellen = (messstellen) => {
    if (messstellen.length === 0)
        return ["", []];
    const parameters = [];
    const conditions = [];
    messstellen.forEach((messstelle, index) => {
        parameters.push(messstelle);
        // Oracle uses :1 :2 etc. for positional binds if passed as an array
        const p = index + 1;
        conditions.push(`("Messstelle" = :${p})`);
    });
    const resultingCondition = `WHERE ${conditions.join(" OR ")}`;
    return [resultingCondition, parameters];
};
