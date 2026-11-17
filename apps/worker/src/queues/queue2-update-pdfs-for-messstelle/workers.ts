import { type Job, Worker, type WorkerOptions } from "bullmq";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { connection } from "../connection";
import "dayjs/locale/de";

import { createDbService } from "@packages/shared/db/dbService";
// commented out in order to get rid of createAndRunStrategies.ts
// import { createPdfMessprotokolleForMessstelle } from "~/messprotokolle/createAndRunStrategies.ts";

import { QUEUE_UPDATE_PDFS_FOR_MESSSTELLE } from "./constants";
import type { Queue2Payload } from "./interfaces";

// setup for dayjs:
dayjs.extend(customParseFormat);
dayjs.locale("de");

export async function runWorker() {
  const dbService = await createDbService();

  async function workerFn(job: Job<Queue2Payload, void>) {
    const payload: Queue2Payload = job.data;

    console.log(
      `XXX Job ${job.id} started for messstelle ${payload.messstelle} / ${payload.dmsOrSdm} / ${payload.updateType}`,
    );

    switch (payload.dmsOrSdm) {
      case "DMS":
        await createPdfMessprotokolleForMessstelle(
          dbService,
          "DMS",
          payload.messstelle,
        );
        break;
      case "SDM":
        throw new Error("SDM file creation not yet implemented");
      // await createSdmPdfFilesForMessstelle(payload.messstelle);
      // break;
    }
  }

  const worker = new Worker<Queue2Payload, void, string>(
    QUEUE_UPDATE_PDFS_FOR_MESSSTELLE,
    workerFn,
    { connection } as WorkerOptions,
  );

  worker.on("completed", (job) => {
    console.log(`${job.id} / ${job.name} has completed!`);
    // console.log(job.data);
  });

  worker.on("failed", (job, err) => {
    console.log(`${job?.id} / ${job?.name} has failed with ${err.message}`);
  });
}
