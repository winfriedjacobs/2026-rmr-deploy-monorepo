import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "dayjs/locale/de";

import { toLocalISOStringWithOffset } from "@apps/web-rmr-pdfs/utils/date";
import { closeConnection } from "@apps/worker/queues/connection.ts";
import type {
  PayloadListeNullwerte,
  PayloadMessprotokoll,
} from "~/queues/queue3-create-pdf/interfaces";
import { addJobToQueue3, closeMyQueue } from "~/queues/queue3-create-pdf/jobs";

// setup for dayjs:
dayjs.extend(customParseFormat);
dayjs.locale("de");

async function _main_queue1_mp() {
  const payload: PayloadMessprotokoll = {
    typ: "PayloadMessprotokoll",
    payload: {
      // messung: [6023, new Date("1988-12-07 00:00:00")],
      messtyp: "DMS",
      messstelle: 465,
      messdatumUhrzeit: toLocalISOStringWithOffset(
        new Date("1996-02-27 00:00:00"),
      ),
    },
  };
  await addJobToQueue3(payload);
}

async function _main_queue2_mp() {
  const payload: PayloadMessprotokoll = {
    typ: "PayloadMessprotokoll",
    payload: {
      // messung: [6023, new Date("1989-01-23 00:00:00")],
      messtyp: "DMS",
      messstelle: 465,
      messdatumUhrzeit: toLocalISOStringWithOffset(
        new Date("1996-03-12 00:00:00"),
      ),
    },
  };
  await addJobToQueue3(payload);
  await closeMyQueue();
}

async function main_queue3_lnw_dms() {
  const payload: PayloadListeNullwerte = {
    typ: "PayloadListeNullwerte",
    payload: {
      messtyp: "DMS",
      von: 433,
      bis: 1801,
      region: "Nord",
    },
  };
  await addJobToQueue3(payload);
}

async function main_queue3_lnw_sdm() {
  const payload: PayloadListeNullwerte = {
    typ: "PayloadListeNullwerte",
    payload: {
      messtyp: "SDM",
      von: 433,
      bis: 1801,
      region: "Nord",
    },
  };
  await addJobToQueue3(payload);
}

// await main_queue1_mp();
// setTimeout(main_queue2_mp, 1000); // ERROR: is dispatched after closeConnection() !

await main_queue3_lnw_dms();
await main_queue3_lnw_sdm();

await closeMyQueue();
await closeConnection(); // because it appears to be a shared connection

console.log("DONE");
