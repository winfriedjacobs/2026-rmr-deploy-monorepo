import { Database } from "bun:sqlite";
import { existsSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { firstAndLast } from "@packages/shared/common/utils/arrays";
import { toSQLiteString } from "@packages/shared/common/utils/formatDate";
import type { NullwerteDMSOriginal } from "@packages/shared/db/interfaces/nullwerteDMS";
import _ from "lodash";
import { REGIONS_WITH_BORDERS, type Region } from "../common/constants/regions";
import type { MessungPair } from "../common/schemas/dmsSdm";
import { BasicDbService } from "./basicDbService";
import type { MessstellenRange } from "./dbTypes";
import type { NullwerteSDMOriginal } from "./interfaces/nullwerteSDM";
import type { BasicProtokollDMSOriginal } from "./interfaces/protokollDMSOriginal";

// private
function createDbClient(): Database {
  const envDbPath = process.env.DB_PATH || "";
  const dbPath = isAbsolute(envDbPath)
    ? envDbPath
    : join(process.cwd(), envDbPath);

  if (!existsSync(dbPath)) {
    throw new Error(`Datenbank nicht gefunden unter: ${dbPath}`);
  }

  // In Bun wird die Database-Klasse aus 'bun:sqlite' importiert (ist aber ansonsten auch ohne Import verfügbar).
  return new Database(dbPath);
}

// public

/**
 * Stellt eine Verbindung zur SQLite-Datenbank her und stellt Methoden zur Verwaltung der Daten bereit.
 */
export class SQliteService extends BasicDbService {
  db: Database | null = null;

  constructor() {
    super();
    this.db = createDbClient();
  }

  close() {
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }

  // DMS
  async fetchNullwerteDMSForMessstelle(
    Messstelle: number | string,
  ): Promise<NullwerteDMSOriginal> {
    if (!this.db) {
      throw new Error("Database not initialized");
    }

    const sql = 'SELECT * FROM "NullwerteDMS" WHERE Messstelle = ?';

    const query = this.db.prepare(sql);

    // query.get() is synchronous in bun:sqlite
    return query.get(Messstelle) as NullwerteDMSOriginal;
  }

  async fetchNullwerteMesssungenForRange(
    messstellenRange: MessstellenRange,
  ): Promise<NullwerteDMSOriginal[]> {
    if (!this.db) {
      throw new Error("Database not initialized");
    }

    const { messstelleVon, messstelleBis } = messstellenRange;
    if (
      messstelleVon === undefined ||
      messstelleVon === null ||
      messstelleBis === undefined ||
      messstelleBis === null
    ) {
      return [];
    }

    const sql = `
      SELECT * FROM "NullwerteDMS" 
      WHERE "Messstelle" >= ? AND "Messstelle" <= ?
      ORDER BY "Messstelle" ASC, "Messdatum" ASC;
    `;

    const query = this.db.prepare(sql);
    return query.all(messstelleVon, messstelleBis) as NullwerteDMSOriginal[];
  }

  async *fetchProtokollDMSForMessungen(
    forMessungen: MessungPair[] = [],
  ): AsyncGenerator<BasicProtokollDMSOriginal> {
    console.log("XXX forMessungen", forMessungen);

    if (!this.db) {
      throw new Error("Database not initialized");
    }

    let sql = `
        SELECT * FROM "ProtokollDMS"
    `;

    const params: (string | number)[] = [];

    if (forMessungen.length > 0) {
      const conditions = forMessungen.map(([messstelle, datum]) => {
        params.push(messstelle);
        params.push(toSQLiteString(datum));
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
      yield* query.iterate(
        ...params,
      ) as IterableIterator<BasicProtokollDMSOriginal>;
    } finally {
      query.finalize();
    }
  }

  // SDM
  async fetchNullwerteSDMForMessstelle(
    Messstelle: number | string,
  ): Promise<NullwerteSDMOriginal> {
    if (!this.db) {
      throw new Error("Database not initialized");
    }

    const sql = 'SELECT * FROM "NullwerteSDM" WHERE Messstelle = ?';

    const query = this.db.prepare(sql);

    // query.get() is synchronous in bun:sqlite
    return query.get(Messstelle) as NullwerteSDMOriginal;
  }

  async *fetchProtokollSDM(): AsyncGenerator<BasicProtokollDMSOriginal> {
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
      yield* query.iterate() as IterableIterator<BasicProtokollDMSOriginal>;
    } finally {
      query.finalize();
    }
  }

  async fetchMessungenFromDb(
    messstelle: number | null,
  ): Promise<MessungPair[]> {
    console.log("XXX getDmsMessungenFromDb", messstelle);

    if (!this.db || _.isNil(messstelle)) {
      return [];
    }

    const sql = `
      SELECT "Messstelle", "MessdatumUhrzeit" FROM "ProtokollDMS" 
      where "Messstelle" = ?
      order by "MessdatumUhrzeit" desc;
    `;

    const query = this.db.prepare(sql);
    return /* results = */ query.all(messstelle) as MessungPair[];
  }

  async fetchNullwerteMessstellenForRegionFromDb(
    region: Region,
  ): Promise<number[]> {
    console.log("XXX getDmsMessstellenForRegionFromDb", region);

    const [lower, upper] = firstAndLast<number>(REGIONS_WITH_BORDERS[region]);
    const sql = `
      SELECT DISTINCT("Messstelle") FROM "ProtokollDMS" 
      WHERE "Messstelle" BETWEEN ? AND ?
      ORDER BY "Messstelle"
    `;

    const query = this.db.prepare(sql);
    return /* results = */ query.all(lower, upper) as number[];
  }
}
