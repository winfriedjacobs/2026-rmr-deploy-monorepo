import type {
  MesskofferImportData,
  MessungSelectData,
} from "@apps/web-rmr-pdfs/messkoffer/typesAndSchemas/messkofferImportData";
import { firstAndLast } from "@packages/shared/common/utils/arrays";
import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import type { MesswerteDistanzOriginal } from "@packages/shared/db/interfaces/messwerteDistanz";
import type { NullwerteDistanzOriginal } from "@packages/shared/db/interfaces/nullwerteDistanz";
import type { NullwerteDMSOriginal } from "@packages/shared/db/interfaces/nullwerteDMS";
import type { B2_B3_basic } from "@packages/shared/db/interfaces/protokollSDM";
import {
  distanzstellenSuedBindNames,
  distanzstellenSuedParams,
} from "@packages/shared/db/oracleServices/utils/distanzstellenSued";
import {
  messstellenSuedBindNames,
  messstellenSuedParams,
} from "@packages/shared/db/oracleServices/utils/messstellenSued";
import { makeBindNamesForArrayOfNumbers } from "@packages/shared/db/oracleServices/utils/parameterNames";
import { from, toArray } from "ix/asynciterable";
import { map } from "ix/asynciterable/operators";
import _ from "lodash";
import type { BindParameters, Connection } from "oracledb";
import oracledb from "oracledb";
import type { DmsOrSdm } from "../../common/constants/dmsOrSdm";
import {
  REGIONS_WITH_BORDERS,
  REGIONS_WITH_BORDERS_DISTANZ,
  type Region,
} from "../../common/constants/regions";
import type { MessungPair } from "../../common/schemas/dmsSdm";
import { BasicDbService } from "../basicDbService";
import type {
  DistanzstellenRangeWithRegion,
  DistanzstellenRangeWithRegionAndFromDate,
  MessstellenRangeWithRegion,
  MessstellenRangeWithRegionAndFromDate,
} from "../dbTypes";
import type { NullwerteSDMOriginal } from "../interfaces/nullwerteSDM";
import type {
  BasicProtokollDMSOriginal,
  ProtokollDMSOriginal,
} from "../interfaces/protokollDMSOriginal";
import type {
  BasicProtokollSDMOriginal,
  ProtokollSDMOriginal,
} from "../interfaces/protokollSDMOriginal";
import { dbConfig } from "./dbConfig";
import { closePool, getDbPool } from "./pool";

// Set the following so CLOBs are returned as strings.
// IMPORTANT because otherwise we get Buffer objects which cannot be converted to JSON,
// which is essential for frondend-backend communication, and which otherwise leads to server errors.
oracledb.fetchAsString = [oracledb.CLOB];

async function _getDbConnectionOLD(): Promise<Connection> {
  // for testing: drop-in replacement for getDbConnection() (see below)
  return await oracledb.getConnection(dbConfig);
}

export async function getDbConnection(): Promise<Connection> {
  const pool = await getDbPool();

  try {
    return await pool.getConnection();
  } catch (err) {
    console.error("Error getting Oracle connection:", err);
    throw err;
  }
}

// local
type SqlParameters = (number | Date)[];

// public

/**
 * Stellt eine Verbindung zur Oracle-Datenbank her.
 */
export class OracleService extends BasicDbService {
  private connection: Connection | null = null;

  async ensureDb() {
    if (!this.connection) {
      this.connection = await getDbConnection();
    }
    if (!this.connection) {
      throw new Error("Database connection not established");
    }
  }

  async *queryStream(
    sql: string,
    bindParams: BindParameters = [],
    resultAsArray: boolean = false,
  ): AsyncGenerator {

    console.log("Datenbankabfrage, SQL", sql);
    console.log("Abfrage-Parameter:", bindParams);

    await this.ensureDb();
    const result = this.connection?.queryStream(sql, bindParams, {
      outFormat: resultAsArray
        ? oracledb.OUT_FORMAT_ARRAY
        : oracledb.OUT_FORMAT_OBJECT,
    });

    if (result) {
      yield* result as unknown as AsyncGenerator;
    }
  }

  async close(): Promise<void> {
    if (this.connection) {
      await this.connection.close();
      this.connection = null;
    }
    await closePool();
  }

  async fetchNullwerteForMessstelle<T extends DmsOrSdm>(
    Messstelle: number | string,
    messtyp: T,
  ): Promise<T extends "DMS" ? NullwerteDMSOriginal : NullwerteSDMOriginal> {
    let tableName: string;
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
    const stream = this.queryStream(sql, [Messstelle]) as AsyncGenerator<
      T extends "DMS" ? NullwerteDMSOriginal : NullwerteSDMOriginal
    >;
    const result = await stream.next();
    return result.value as T extends "DMS"
      ? NullwerteDMSOriginal
      : NullwerteSDMOriginal;
  }

  // DMS

  async *fetchNullwerteMessungenForRangeAsStream(
    messstellenRangeWithRegion: MessstellenRangeWithRegion,
    reducedColumns: boolean = true,
  ): AsyncGenerator<NullwerteDMSOriginal | NullwerteSDMOriginal> {
    const { messtyp, von, bis, region } = messstellenRangeWithRegion;
    if (_.isNil(von) || _.isNil(bis) || _.isNil(messtyp) || _.isNil(region)) {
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

    let params: BindParameters = { lower: von, upper: bis };
    let sqlWhere = `WHERE nw."Messstelle" BETWEEN :lower AND :upper`;
    switch (region) {
      case "West": {
        params = { ...params, ...messstellenSuedParams() };
        sqlWhere += `\nAND nw."Messstelle" NOT IN (${messstellenSuedBindNames()})`;
        break;
      }
      case "Süd": {
        params = { ...params, ...messstellenSuedParams() };
        sqlWhere += `\nAND nw."Messstelle" IN (${messstellenSuedBindNames()})`;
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

    const stream = this.queryStream(sql, params, false) as AsyncGenerator<
      NullwerteDMSOriginal | NullwerteSDMOriginal
    >;

    if (stream) {
      yield* stream;
    }
  }

  async *fetchProtokollMessungenForRangeAsStream(
    messstellenRangeWithRegionAndFromDate: MessstellenRangeWithRegionAndFromDate,
    reducedColumns?: boolean,
  ): AsyncGenerator<ProtokollDMSOriginal | ProtokollSDMOriginal> {
    const { messtyp, von, bis, fromDate, region } =
      messstellenRangeWithRegionAndFromDate;

    if (
      _.isNil(von) ||
      _.isNil(bis) ||
      _.isNil(messtyp) ||
      _.isNil(region)
      // fromDate may be null/undefined
    ) {
      return;
    }

    let tableName: "ProtokollDMS" | "ProtokollSDM";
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
    let params: BindParameters = { lower: von, upper: bis };
    if (fromDate) {
      sqlWhere += `\nAND "MessdatumUhrzeit" >= :fromDate`;
      const fromDateForQuery = new Date(fromDate);
      params = { ...params, fromDate: fromDateForQuery };
    }

    switch (region) {
      case "West": {
        params = { ...params, ...messstellenSuedParams() };
        sqlWhere += `\n  AND "Messstelle" NOT IN (${messstellenSuedBindNames()})`;
        break;
      }
      case "Süd": {
        params = { ...params, ...messstellenSuedParams() };
        sqlWhere += `\n  AND "Messstelle" IN (${messstellenSuedBindNames()})`;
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

    const stream = this.queryStream(sql, params, false) as AsyncGenerator<
      ProtokollDMSOriginal | ProtokollSDMOriginal
    >;

    if (stream) {
      yield* stream;
    }
  }

  async *fetchProtokollDMSForMessungen(
    forMessungen: MessungPair[] = [],
  ): AsyncGenerator<BasicProtokollDMSOriginal> {
    const [sqlWhere, bindParams]: [string, SqlParameters] =
      makeWhereExpressionForMessungen(forMessungen);

    const sql = `
      SELECT *
      FROM DMSSDM."ProtokollDMS" ${sqlWhere}
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;

    const stream = this.queryStream(
      sql,
      bindParams,
    ) as AsyncGenerator<BasicProtokollDMSOriginal>;

    if (stream) {
      yield* stream;
    }
  }

  async *fetchProtokollForMessung(
    messung: MessungPair,
    messtyp: DmsOrSdm,
  ): AsyncGenerator<BasicProtokollDMSOriginal> {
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
    const stream = this.queryStream(
      sql,
      params,
    ) as AsyncGenerator<BasicProtokollDMSOriginal>;

    if (stream) {
      yield* stream;
    }
  }

  async *fetchLatestProtokollForMessstelle(
    messstelle: number,
    messtyp: DmsOrSdm,
  ): AsyncGenerator<BasicProtokollDMSOriginal | BasicProtokollSDMOriginal> {
    // yields the latest (ProtokollDMSOriginal | BasicProtokollSDMOriginal) for messstelle,
    let tableName: string;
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
    const stream = this.queryStream(
      sql,
      params,
    ) as AsyncGenerator<BasicProtokollDMSOriginal>;

    if (stream) {
      yield* stream;
    }
  }

  async *fetchProtokollDMSForMessstellen(
    forMessstellen: number[] = [],
  ): AsyncGenerator<BasicProtokollDMSOriginal> {
    const [sqlWhere, bindParams]: [string, SqlParameters] =
      makeWhereExpressionForMessstellen(forMessstellen);

    const sql = `
      SELECT *
      FROM DMSSDM."ProtokollDMS" ${sqlWhere}
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;

    const stream = this.queryStream(
      sql,
      bindParams,
    ) as AsyncGenerator<BasicProtokollDMSOriginal>;

    if (stream) {
      yield* stream;
    }
  }

  async *fetchProtokollSDM(): AsyncGenerator<BasicProtokollDMSOriginal> {
    const sql = `
      SELECT *
      FROM DMSSDM."ProtokollSDM"
      ORDER BY "Messstelle", "MessdatumUhrzeit"
    `;

    const stream = this.queryStream(
      sql,
    ) as AsyncGenerator<BasicProtokollDMSOriginal>;
    if (stream) {
      yield* stream;
    }
  }

  async *fetchAllDmsMessungenFromDb(): AsyncGenerator<MessungPair> {
    const sql = `
      SELECT "Messstelle", "MessdatumUhrzeit"
      FROM DMSSDM."ProtokollDMS"
      order by "Messstelle", "MessdatumUhrzeit"
    `;

    const stream = this.queryStream(
      sql,
      [],
      true,
    ) as AsyncGenerator<MessungPair>;
    if (stream) {
      yield* stream;
    }
  }

  async fetchNullwerteMessstellenForRegionFromDb(
    messtyp: DmsOrSdm,
    region: Region,
  ): Promise<number[]> {
    const [lower, upper] = firstAndLast<number>(REGIONS_WITH_BORDERS[region]);

    let params: BindParameters = { upper, lower };
    let sqlWhere = `WHERE "Messstelle" BETWEEN :lower AND :upper`;

    switch (region) {
      case "West": {
        params = { ...params, ...messstellenSuedParams() };
        sqlWhere += `\n  AND "Messstelle" NOT IN (${messstellenSuedBindNames()})`;
        break;
      }
      case "Süd": {
        params = { ...params, ...messstellenSuedParams() };
        sqlWhere += `\n  AND "Messstelle" IN (${messstellenSuedBindNames()})`;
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

    const iterable = this.queryStream(sql, params, true) as AsyncGenerator<
      [number]
    >;
    const stream = from(iterable).pipe(map(([num]) => num));
    return toArray(stream);
  }

  async fetchNullwerteDistanzstellenForRegionFromDb(
    region: Region,
  ): Promise<string[]> {
    const [lower, upper] = firstAndLast<string>(
      REGIONS_WITH_BORDERS_DISTANZ[region],
    );

    let params = { lower, upper };
    let sqlWhere = `WHERE TRIM("Messstelle") BETWEEN :lower AND :upper`;

    switch (region) {
      case "West": {
        params = { ...params, ...distanzstellenSuedParams() };
        sqlWhere += `\nAND TRIM("Messstelle") NOT IN (${distanzstellenSuedBindNames()})`;
        break;
      }
      case "Süd": {
        params = { ...params, ...distanzstellenSuedParams() };
        sqlWhere += `\nAND TRIM("Messstelle") IN (${distanzstellenSuedBindNames()})`;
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

    const iterable = this.queryStream(sql, params, true) as AsyncGenerator<
      [string]
    >;
    const stream = from(iterable).pipe(map(([num]) => num));
    return toArray(stream);
  }

  async *fetchNullwerteDistanzForRangeAsStream(
    distanzstellenRangeWithRegion: DistanzstellenRangeWithRegion,
    // reducedColumns: boolean = true,  // TODO this param is not used yet (would make things more complicated than necessary...
  ): AsyncGenerator<NullwerteDistanzOriginal> {
    const { von, bis, region } = distanzstellenRangeWithRegion;
    if (_.isNil(von) || _.isNil(bis) || _.isNil(region)) {
      return; // without yield
    }

    let sqlWhere = `WHERE TRIM(DNW."Messstelle") BETWEEN :lower AND :upper`;
    let params: BindParameters = { lower: von, upper: bis };

    switch (region) {
      case "West": {
        params = { ...params, ...distanzstellenSuedParams() };
        sqlWhere += `\nAND TRIM(DNW."Messstelle") NOT IN (${distanzstellenSuedBindNames()})`;
        break;
      }
      case "Süd": {
        params = { ...params, ...distanzstellenSuedParams() };
        sqlWhere += `\nAND TRIM(DNW."Messstelle") IN (${distanzstellenSuedBindNames()})`;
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

    const stream = this.queryStream(
      sql,
      params,
      false,
    ) as AsyncGenerator<NullwerteDistanzOriginal>;
    if (stream) {
      yield* stream;
    }
  }

  async *fetchMesswerteDistanzForRangeAsStream(
    distanzstellenRangeWithRegionAndFromDate: DistanzstellenRangeWithRegionAndFromDate,
    // reducedColumns: boolean = true,  // TODO this param is not used yet (would make things more complicated than necessary...
  ): AsyncGenerator<MesswerteDistanzOriginal> {
    const { von, bis, fromDate, region } =
      distanzstellenRangeWithRegionAndFromDate;

    if (_.isNil(von) || _.isNil(bis) || _.isNil(region)) {
      return; // without yield
    }

    let sqlWhere = `WHERE DM_CLEAN."Messstelle" BETWEEN :lower AND :upper`;
    let params: BindParameters = { lower: von, upper: bis };

    switch (region) {
      case "West": {
        sqlWhere += `\n AND DM_CLEAN."Messstelle" NOT IN (${distanzstellenSuedBindNames()})`;
        params = { ...params, ...distanzstellenSuedParams() };
        break;
      }
      case "Süd": {
        sqlWhere += `\n AND DM_CLEAN."Messstelle" IN (${distanzstellenSuedBindNames()})`;
        params = { ...params, ...distanzstellenSuedParams() };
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
      const stream = this.queryStream(
        sql,
        params,
        false,
      ) as AsyncGenerator<MesswerteDistanzOriginal>;
      if (stream) {
        yield* stream;
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  async fetchProtokollMessstellenForRegionFromDb(
    messtyp: DmsOrSdm,
    region: Region,
  ): Promise<number[]> {
    const [lower, upper] = firstAndLast<number>(REGIONS_WITH_BORDERS[region]);
    let params: BindParameters = { upper, lower };
    let sqlWhere = `WHERE "Messstelle" BETWEEN :lower AND :upper`;
    switch (region) {
      case "West": {
        params = { ...params, ...messstellenSuedParams() };
        sqlWhere += `\n  AND "Messstelle" NOT IN (${messstellenSuedBindNames()})`;
        break;
      }
      case "Süd": {
        params = { ...params, ...messstellenSuedParams() };
        sqlWhere += `\n  AND "Messstelle" IN (${messstellenSuedBindNames()})`;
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

    const iterable = this.queryStream(sql, params, true) as AsyncGenerator<
      [number]
    >;
    const stream = from(iterable).pipe(map(([num]) => num));
    return toArray(stream);
  }

  async fetchMessungenFromDb(
    messtyp: DmsOrSdm | null,
    messstelle: number | null,
  ): Promise<MessungPair[]> {
    if (
      messtyp === null ||
      messtyp === undefined ||
      messstelle === null ||
      messstelle === undefined
    ) {
      return [];
    }
    const tableName = messtyp === "DMS" ? "ProtokollDMS" : "ProtokollSDM"; // TODO: switch(){} with throw Error
    const sql = `
      SELECT "Messstelle", "MessdatumUhrzeit"
      FROM DMSSDM."${tableName}"
      where "Messstelle" = :messstelle
      order by "MessdatumUhrzeit" asc
    `;

    const stream = this.queryStream(
      sql,
      { messstelle },
      true,
    ) as AsyncGenerator<MessungPair>;

    return toArray(from(stream));
  }

  async fetchMesswerteDistanzstellenForRegionFromDb(
    region: Region,
  ): Promise<string[]> {
    const [lower, upper] = firstAndLast<string>(
      REGIONS_WITH_BORDERS_DISTANZ[region],
    );

    let params = { lower, upper };
    let sqlWhere = `WHERE TRIM("Messstelle") BETWEEN :lower AND :upper`;

    switch (region) {
      case "West": {
        params = { ...params, ...distanzstellenSuedParams() };
        sqlWhere += `\nAND TRIM("Messstelle") NOT IN (${distanzstellenSuedBindNames()})`;
        break;
      }
      case "Süd": {
        params = { ...params, ...distanzstellenSuedParams() };
        sqlWhere += `\nAND TRIM("Messstelle") IN (${distanzstellenSuedBindNames()})`;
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

    const iterable = this.queryStream(sql, params, true) as AsyncGenerator<
      [string]
    >;
    const stream = from(iterable).pipe(map(([num]) => num));
    return toArray(stream);
  }

  async fetch_SDM_DMS_WeginformationBefore(
    messstelle: number,
  ): Promise<string> {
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

    const stream = this.queryStream(
      sql,
      { messstelle },
      true,
    ) as AsyncGenerator<string>;
    const result: [string][] = await toArray(from(stream));

    return `(vor ${messstelle}:) ${result?.[0]?.[0] ?? "---"}`;
  }

  async fetch_SDM_DMS_WeginformationBetween(
    messstelleA: number,
    messstelleB: number,
  ): Promise<string> {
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

    const stream = this.queryStream(
      sql,
      { messstelleA, messstelleB },
      true,
    ) as AsyncGenerator<string>;
    const result: [string][] = await toArray(from(stream));

    // return (result?.[0]?.[0] ?? "---") + " (zwischen " + messstelleA + " und " + messstelleB + ")";
    const listOfStrings = result.map((subList) => subList[0]);

    return `(zwischen ${messstelleA} und ${messstelleB}:) ${listOfStrings.join(" | ") || "---"}`;
  }

  async fetch_SDM_DMS_WeginformationAfter(messstelle: number): Promise<string> {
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

    const stream = this.queryStream(
      sql,
      { messstelle },
      true,
    ) as AsyncGenerator<string>;
    const result: [string][] = await toArray(from(stream));

    return `(nach ${messstelle}:) ${result?.[0]?.[0] ?? "---"}`;
  }

  async fetchLaengsdehnungenAndNullwertLaengsdehnungenFromProtokollDMS(
    messstelle: number | string,
    messdatumUhrzeit: Date,
  ): Promise<{
    laengsdehnungen: Quadrupel<number | null>;
    nullwertLaengsdehnungen: Quadrupel<number | null>;
  } | null> {
    type QueryResult = Pick<
      ProtokollDMSOriginal,
      | "Laengsdehnung1"
      | "Laengsdehnung2"
      | "Laengsdehnung3"
      | "Laengsdehnung4"
      | "NullwertLaengsdehnung1"
      | "NullwertLaengsdehnung2"
      | "NullwertLaengsdehnung3"
      | "NullwertLaengsdehnung4"
    >;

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

    const stream = this.queryStream(
      sql,
      { messstelle, messdatumUhrzeit },
      false,
    ) as AsyncGenerator<QueryResult>;
    const results: [QueryResult] | [] = await toArray(from(stream));

    const result = results[0] || null;

    if (result === null) {
      return null;
    }

    const laengsdehnungen: Quadrupel<number | null> = [
      result.Laengsdehnung1,
      result.Laengsdehnung2,
      result.Laengsdehnung3,
      result.Laengsdehnung4,
    ];
    const nullwertLaengsdehnungen: Quadrupel<number | null> = [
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

  async fetchB2AndNullwerteB2FromProtokollSDM(
    messstelle: number | string,
    messdatumUhrzeit: Date,
  ): Promise<{
    B2: B2_B3_basic<number>;
    nullwerteB2: B2_B3_basic<number>;
  } | null> {
    type QueryResult = Pick<
      ProtokollSDMOriginal,
      | "B2_A"
      | "B2_B"
      | "B2_C"
      | "B2_D"
      | "NullwertB2_A"
      | "NullwertB2_B"
      | "NullwertB2_C"
      | "NullwertB2_D"
    >;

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

    const stream = this.queryStream(
      sql,
      { messstelle, messdatumUhrzeit },
      false,
    ) as AsyncGenerator<QueryResult>;
    const results: [QueryResult] | [] = await toArray(from(stream));

    const result = results[0] || null;

    if (result === null) {
      return null;
    }

    const B2: B2_B3_basic<number> = {
      A: result.B2_A,
      B: result.B2_B,
      C: result.B2_C,
      D: result.B2_D,
    };
    const nullwerteB2: B2_B3_basic<number> = {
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

  async selectMessstellenWithNullwerteDMSRecords(
    messstellen: number[],
  ): Promise<Set<number>> {
    if (messstellen.length === 0) {
      return new Set<number>();
    }

    const params = messstellen;
    const sqlWhere = `WHERE "Messstelle" IN (${makeBindNamesForArrayOfNumbers(messstellen)})`;

    const sql = `
      SELECT "Messstelle"
      FROM DMSSDM."NullwerteDMS" ${sqlWhere};
    `;

    const stream = from(
      this.queryStream(sql, params, true) as AsyncGenerator<number>,
    ).pipe(
      map(([messstelle]: [number]) => messstelle),
    ) as AsyncIterable<number>;

    const rawResult = await toArray(from(stream));
    return new Set<number>(rawResult);
  }

  async selectDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
    messungSelectData: MessungSelectData,
  ): Promise<ProtokollDMSOriginal | null> {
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

    const stream = this.queryStream(
      sql,
      params,
      false,
    ) as AsyncGenerator<ProtokollDMSOriginal>;

    const arrResults = await toArray(from(stream));

    return arrResults[0] ?? null;
  }

  async replaceDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(
    protokollDMSOriginal: ProtokollDMSOriginal,
  ): Promise<boolean> {
    await this.ensureDb();

    const params = {
      Messstelle: protokollDMSOriginal.Messstelle,
      MessdatumUhrzeit: protokollDMSOriginal.MessdatumUhrzeit,
      PersonalNr: protokollDMSOriginal.PersonalNr,
      Wetter: protokollDMSOriginal.Wetter,
      Temperatur: protokollDMSOriginal.Temperatur,
      Leitungsdruck: protokollDMSOriginal.Leitungsdruck,
      Bemerkungen: protokollDMSOriginal.Bemerkungen,
      Laengsdehnung1: protokollDMSOriginal.Laengsdehnung1,
      Laengsdehnung2: protokollDMSOriginal.Laengsdehnung2,
      Laengsdehnung3: protokollDMSOriginal.Laengsdehnung3,
      Laengsdehnung4: protokollDMSOriginal.Laengsdehnung4,
      Umfangsdehnung1: protokollDMSOriginal.Umfangsdehnung1,
      Umfangsdehnung4: protokollDMSOriginal.Umfangsdehnung4,
      IsowertLaengsdehnung1: protokollDMSOriginal.IsowertLaengsdehnung1,
      IsowertLaengsdehnung2: protokollDMSOriginal.IsowertLaengsdehnung2,
      IsowertLaengsdehnung3: protokollDMSOriginal.IsowertLaengsdehnung3,
      IsowertLaengsdehnung4: protokollDMSOriginal.IsowertLaengsdehnung4,
      IsowertUmfangsdehnung1: protokollDMSOriginal.IsowertUmfangsdehnung1,
      IsowertUmfangsdehnung4: protokollDMSOriginal.IsowertUmfangsdehnung4,
      NullwertMessdatum: protokollDMSOriginal.NullwertMessdatum,
      MessAnlass: protokollDMSOriginal["Mess-Anlass"],
      KriteriumPressung: protokollDMSOriginal.KriteriumPressung,
      KriteriumZerrung: protokollDMSOriginal.KriteriumZerrung,
      Grad1: protokollDMSOriginal.Grad1,
      Grad2: protokollDMSOriginal.Grad2,
      Grad3: protokollDMSOriginal.Grad3,
      Grad4: protokollDMSOriginal.Grad4,
      NullwertLaengsdehnung1: protokollDMSOriginal.NullwertLaengsdehnung1,
      NullwertLaengsdehnung2: protokollDMSOriginal.NullwertLaengsdehnung2,
      NullwertLaengsdehnung3: protokollDMSOriginal.NullwertLaengsdehnung3,
      NullwertLaengsdehnung4: protokollDMSOriginal.NullwertLaengsdehnung4,
      NullwertUmfangsdehnung1: protokollDMSOriginal.NullwertUmfangsdehnung1,
      NullwertUmfangsdehnung4: protokollDMSOriginal.NullwertUmfangsdehnung4,
      NullwertBemerkungen: protokollDMSOriginal.NullwertBemerkungen,
      Berechnet_Alt_MaximaleLaengsdehnung:
        protokollDMSOriginal.Berechnet_Alt_MaximaleLaengsdehnung,
      Berechnet_Alt_Maximalwert: protokollDMSOriginal.Berechnet_Alt_Maximalwert,
      Berechnet_Alt_Minimalwert: protokollDMSOriginal.Berechnet_Alt_Minimalwert,
      Berechnet_Alt_Delta: protokollDMSOriginal.Berechnet_Alt_Delta,
      Berechnet_Alt_Plausibilitaet:
        protokollDMSOriginal.Berechnet_Alt_Plausibilität,
    };

    const deleteSql = `
      DELETE FROM DMSSDM."ProtokollDMS"
      WHERE "Messstelle" = :Messstelle
        AND TRUNC("MessdatumUhrzeit", 'MI') = TRUNC(:MessdatumUhrzeit, 'MI');
     `;

    const insertSql = `
      INSERT INTO DMSSDM."ProtokollDMS" (
        "Messstelle",
        "MessdatumUhrzeit",
        "PersonalNr",
        "Wetter",
        "Temperatur",
        "Leitungsdruck",
        "Bemerkungen",
        "Laengsdehnung1",
        "Laengsdehnung2",
        "Laengsdehnung3",
        "Laengsdehnung4",
        "Umfangsdehnung1",
        "Umfangsdehnung4",
        "IsowertLaengsdehnung1",
        "IsowertLaengsdehnung2",
        "IsowertLaengsdehnung3",
        "IsowertLaengsdehnung4",
        "IsowertUmfangsdehnung1",
        "IsowertUmfangsdehnung4",
        "NullwertMessdatum",
        "Mess-Anlass",
        "KriteriumPressung",
        "KriteriumZerrung",
        "Grad1",
        "Grad2",
        "Grad3",
        "Grad4",
        "NullwertLaengsdehnung1",
        "NullwertLaengsdehnung2",
        "NullwertLaengsdehnung3",
        "NullwertLaengsdehnung4",
        "NullwertUmfangsdehnung1",
        "NullwertUmfangsdehnung4",
        "NullwertBemerkungen",
        "Berechnet_Alt_MaximaleLaengsdehnung",
        "Berechnet_Alt_Maximalwert",
        "Berechnet_Alt_Minimalwert",
        "Berechnet_Alt_Delta",
        "Berechnet_Alt_Plausibilität"
      ) VALUES (
        :Messstelle,
        :MessdatumUhrzeit,
        :PersonalNr,
        :Wetter,
        :Temperatur,
        :Leitungsdruck,
        :Bemerkungen,
        :Laengsdehnung1,
        :Laengsdehnung2,
        :Laengsdehnung3,
        :Laengsdehnung4,
        :Umfangsdehnung1,
        :Umfangsdehnung4,
        :IsowertLaengsdehnung1,
        :IsowertLaengsdehnung2,
        :IsowertLaengsdehnung3,
        :IsowertLaengsdehnung4,
        :IsowertUmfangsdehnung1,
        :IsowertUmfangsdehnung4,
        :NullwertMessdatum,
        :MessAnlass,
        :KriteriumPressung,
        :KriteriumZerrung,
        :Grad1,
        :Grad2,
        :Grad3,
        :Grad4,
        :NullwertLaengsdehnung1,
        :NullwertLaengsdehnung2,
        :NullwertLaengsdehnung3,
        :NullwertLaengsdehnung4,
        :NullwertUmfangsdehnung1,
        :NullwertUmfangsdehnung4,
        :NullwertBemerkungen,
        :Berechnet_Alt_MaximaleLaengsdehnung,
        :Berechnet_Alt_Maximalwert,
        :Berechnet_Alt_Minimalwert,
        :Berechnet_Alt_Delta,
        :Berechnet_Alt_Plausibilitaet
      );
    `;


    console.log("Datenbankabfrage, deleteSQL", deleteSql);
    console.log("Datenbankabfrage, insertSql", insertSql);
    // console.log("Abfrage-Parameter:", bindParams);

    try {
      await this.connection?.execute(
        deleteSql,
        {
          Messstelle: params.Messstelle,
          MessdatumUhrzeit: params.MessdatumUhrzeit,
        },
        { autoCommit: false },
      );

      await this.connection?.execute(insertSql, params, { autoCommit: false });
      await this.connection?.commit();
      return true;
    } catch (error) {
      await this.connection?.rollback();
      console.error("Error replacing DMS measurement:", error);
      return false;
    }
  }

  async saveMesskofferImportData(data: MesskofferImportData): Promise<void> {
    await this.ensureDb();

    let messdatumUhrzeit = data.MessdatumUhrzeit;
    if (!messdatumUhrzeit || !(messdatumUhrzeit instanceof Date)) {
      const day = Math.floor(data.tagUndMonat / 100);
      const month = data.tagUndMonat % 100;
      const hour = Math.floor(data.stundeUndMinute / 100);
      const minute = data.stundeUndMinute % 100;
      messdatumUhrzeit = new Date(
        data.jahr,
        month - 1,
        day,
        hour,
        minute,
        Math.floor(data.sekunde),
        Math.round((data.sekunde % 1) * 1000),
      );
    }

    const params = {
      Messstelle: data.Messstelle,
      MessdatumUhrzeit: messdatumUhrzeit,
      PersonalNr: data.PersonalNr,
      Temperatur: data.Temperatur,
      Laengsdehnung1: data.Laengsdehnung1,
      Laengsdehnung2: data.Laengsdehnung2,
      Laengsdehnung3: data.Laengsdehnung3,
      Laengsdehnung4: data.Laengsdehnung4,
      Umfangsdehnung1: data.Umfangsdehnung1,
      Umfangsdehnung4: data.Umfangsdehnung4,
      IsowertLaengsdehnung1: data.IsowertLaengsdehnung1,
      IsowertLaengsdehnung2: data.IsowertLaengsdehnung2,
      IsowertLaengsdehnung3: data.IsowertLaengsdehnung3,
      IsowertLaengsdehnung4: data.IsowertLaengsdehnung4,
      IsowertUmfangsdehnung1: data.IsowertUmfangsdehnung1,
      IsowertUmfangsdehnung4: data.IsowertUmfangsdehnung4,
    };

    const sql = `
      MERGE INTO DMSSDM."ProtokollDMS" target
      USING (
        SELECT
          :Messstelle AS "Messstelle",
          :MessdatumUhrzeit AS "MessdatumUhrzeit",
          :PersonalNr AS "PersonalNr",
          :Temperatur AS "Temperatur",
          :Laengsdehnung1 AS "Laengsdehnung1",
          :Laengsdehnung2 AS "Laengsdehnung2",
          :Laengsdehnung3 AS "Laengsdehnung3",
          :Laengsdehnung4 AS "Laengsdehnung4",
          :Umfangsdehnung1 AS "Umfangsdehnung1",
          :Umfangsdehnung4 AS "Umfangsdehnung4",
          :IsowertLaengsdehnung1 AS "IsowertLaengsdehnung1",
          :IsowertLaengsdehnung2 AS "IsowertLaengsdehnung2",
          :IsowertLaengsdehnung3 AS "IsowertLaengsdehnung3",
          :IsowertLaengsdehnung4 AS "IsowertLaengsdehnung4",
          :IsowertUmfangsdehnung1 AS "IsowertUmfangsdehnung1",
          :IsowertUmfangsdehnung4 AS "IsowertUmfangsdehnung4",
          nw."Messdatum" AS "NullwertMessdatum",
          nw."Mess-Anlass" AS "Mess-Anlass",
          nw."KriteriumPressung" AS "KriteriumPressung",
          nw."KriteriumZerrung" AS "KriteriumZerrung",
          nw."Grad1" AS "Grad1",
          nw."Grad2" AS "Grad2",
          nw."Grad3" AS "Grad3",
          nw."Grad4" AS "Grad4",
          nw."Laengsdehnung1" AS "NullwertLaengsdehnung1",
          nw."Laengsdehnung2" AS "NullwertLaengsdehnung2",
          nw."Laengsdehnung3" AS "NullwertLaengsdehnung3",
          nw."Laengsdehnung4" AS "NullwertLaengsdehnung4",
          nw."Umfangsdehnung1" AS "NullwertUmfangsdehnung1",
          nw."Umfangsdehnung4" AS "NullwertUmfangsdehnung4",
          nw."Bemerkungen" AS "NullwertBemerkungen",
          0 AS "Berechnet_Alt_MaximaleLaengsdehnung",
          0 AS "Berechnet_Alt_Maximalwert",
          0 AS "Berechnet_Alt_Minimalwert",
          0 AS "Berechnet_Alt_Delta",
          0 AS "Berechnet_Alt_Plausibilität",
          0 AS "PDF_ist_abgespeichert"
        FROM DMSSDM."NullwerteDMS" nw
        WHERE nw."Messstelle" = :Messstelle
      ) src
      ON (target."Messstelle" = src."Messstelle" AND target."MessdatumUhrzeit" = src."MessdatumUhrzeit")
      WHEN MATCHED THEN
        UPDATE SET
          target."PersonalNr" = src."PersonalNr",
          target."Temperatur" = src."Temperatur",
          target."Laengsdehnung1" = src."Laengsdehnung1",
          target."Laengsdehnung2" = src."Laengsdehnung2",
          target."Laengsdehnung3" = src."Laengsdehnung3",
          target."Laengsdehnung4" = src."Laengsdehnung4",
          target."Umfangsdehnung1" = src."Umfangsdehnung1",
          target."Umfangsdehnung4" = src."Umfangsdehnung4",
          target."IsowertLaengsdehnung1" = src."IsowertLaengsdehnung1",
          target."IsowertLaengsdehnung2" = src."IsowertLaengsdehnung2",
          target."IsowertLaengsdehnung3" = src."IsowertLaengsdehnung3",
          target."IsowertLaengsdehnung4" = src."IsowertLaengsdehnung4",
          target."IsowertUmfangsdehnung1" = src."IsowertUmfangsdehnung1",
          target."IsowertUmfangsdehnung4" = src."IsowertUmfangsdehnung4",
          target."NullwertMessdatum" = src."NullwertMessdatum",
          target."Mess-Anlass" = src."Mess-Anlass",
          target."KriteriumPressung" = src."KriteriumPressung",
          target."KriteriumZerrung" = src."KriteriumZerrung",
          target."Grad1" = src."Grad1",
          target."Grad2" = src."Grad2",
          target."Grad3" = src."Grad3",
          target."Grad4" = src."Grad4",
          target."NullwertLaengsdehnung1" = src."NullwertLaengsdehnung1",
          target."NullwertLaengsdehnung2" = src."NullwertLaengsdehnung2",
          target."NullwertLaengsdehnung3" = src."NullwertLaengsdehnung3",
          target."NullwertLaengsdehnung4" = src."NullwertLaengsdehnung4",
          target."NullwertUmfangsdehnung1" = src."NullwertUmfangsdehnung1",
          target."NullwertUmfangsdehnung4" = src."NullwertUmfangsdehnung4",
          target."NullwertBemerkungen" = src."NullwertBemerkungen",
          target."Berechnet_Alt_MaximaleLaengsdehnung" = src."Berechnet_Alt_MaximaleLaengsdehnung",
          target."Berechnet_Alt_Maximalwert" = src."Berechnet_Alt_Maximalwert",
          target."Berechnet_Alt_Minimalwert" = src."Berechnet_Alt_Minimalwert",
          target."Berechnet_Alt_Delta" = src."Berechnet_Alt_Delta",
          target."Berechnet_Alt_Plausibilität" = src."Berechnet_Alt_Plausibilität",
          target."PDF_ist_abgespeichert" = src."PDF_ist_abgespeichert"
      WHEN NOT MATCHED THEN
        INSERT (
          "Messstelle",
          "MessdatumUhrzeit",
          "PersonalNr",
          "Temperatur",
          "Laengsdehnung1",
          "Laengsdehnung2",
          "Laengsdehnung3",
          "Laengsdehnung4",
          "Umfangsdehnung1",
          "Umfangsdehnung4",
          "IsowertLaengsdehnung1",
          "IsowertLaengsdehnung2",
          "IsowertLaengsdehnung3",
          "IsowertLaengsdehnung4",
          "IsowertUmfangsdehnung1",
          "IsowertUmfangsdehnung4",
          "NullwertMessdatum",
          "Mess-Anlass",
          "KriteriumPressung",
          "KriteriumZerrung",
          "Grad1",
          "Grad2",
          "Grad3",
          "Grad4",
          "NullwertLaengsdehnung1",
          "NullwertLaengsdehnung2",
          "NullwertLaengsdehnung3",
          "NullwertLaengsdehnung4",
          "NullwertUmfangsdehnung1",
          "NullwertUmfangsdehnung4",
          "NullwertBemerkungen",
          "Berechnet_Alt_MaximaleLaengsdehnung",
          "Berechnet_Alt_Maximalwert",
          "Berechnet_Alt_Minimalwert",
          "Berechnet_Alt_Delta",
          "Berechnet_Alt_Plausibilität",
          "PDF_ist_abgespeichert"
        )
        VALUES (
          src."Messstelle",
          src."MessdatumUhrzeit",
          src."PersonalNr",
          src."Temperatur",
          src."Laengsdehnung1",
          src."Laengsdehnung2",
          src."Laengsdehnung3",
          src."Laengsdehnung4",
          src."Umfangsdehnung1",
          src."Umfangsdehnung4",
          src."IsowertLaengsdehnung1",
          src."IsowertLaengsdehnung2",
          src."IsowertLaengsdehnung3",
          src."IsowertLaengsdehnung4",
          src."IsowertUmfangsdehnung1",
          src."IsowertUmfangsdehnung4",
          src."NullwertMessdatum",
          src."Mess-Anlass",
          src."KriteriumPressung",
          src."KriteriumZerrung",
          src."Grad1",
          src."Grad2",
          src."Grad3",
          src."Grad4",
          src."NullwertLaengsdehnung1",
          src."NullwertLaengsdehnung2",
          src."NullwertLaengsdehnung3",
          src."NullwertLaengsdehnung4",
          src."NullwertUmfangsdehnung1",
          src."NullwertUmfangsdehnung4",
          src."NullwertBemerkungen",
          src."Berechnet_Alt_MaximaleLaengsdehnung",
          src."Berechnet_Alt_Maximalwert",
          src."Berechnet_Alt_Minimalwert",
          src."Berechnet_Alt_Delta",
          src."Berechnet_Alt_Plausibilität",
          src."PDF_ist_abgespeichert"
        )
    `;

    await this.connection?.execute(sql, params, { autoCommit: true });
  }
}

// SQL expressions

const makeWhereExpressionForMessungen = (
  messungen: MessungPair[],
): [string, SqlParameters] => {
  if (messungen.length === 0) return ["", []];

  const parameters: SqlParameters = [];
  const conditions: string[] = [];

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

const makeWhereExpressionForMessstellen = (
  messstellen: number[],
): [string, SqlParameters] => {
  if (messstellen.length === 0) return ["", []];

  const parameters: SqlParameters = [];
  const conditions: string[] = [];

  messstellen.forEach((messstelle, index) => {
    parameters.push(messstelle);
    // Oracle uses :1 :2 etc. for positional binds if passed as an array
    const p = index + 1;
    conditions.push(`("Messstelle" = :${p})`);
  });
  const resultingCondition = `WHERE ${conditions.join(" OR ")}`;
  return [resultingCondition, parameters];
};
