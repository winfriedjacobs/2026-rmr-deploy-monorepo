import { type Job, Worker, type WorkerOptions } from "bullmq";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { connection } from "../../connection";
import "dayjs/locale/de";
import { handleJobListeMesswerte } from "~/queues/queue3-create-pdf/workers/listenMesswerte.ts";
import { handleJobListeNullwerte } from "~/queues/queue3-create-pdf/workers/listenNullwerte.ts";
import { handleJobMessprotokoll } from "~/queues/queue3-create-pdf/workers/messprotokoll.ts";
import { QUEUE_CREATE_PDF_JUST_IN_TIME } from "../constants";
import type { Queue3Payload, Queue3WorkerResult } from "../interfaces";

// import { sleep } from "~/utils/sleep.ts";

// setup for dayjs:
dayjs.extend(customParseFormat);
dayjs.locale("de");

async function workerFn(
  job: Job<Queue3Payload, void>,
): Promise<Queue3WorkerResult> {
  const q3Payload: Queue3Payload = job.data;

  console.log(`XXX Job ${job.id} started`, q3Payload.payload);

  let result: Queue3WorkerResult;

  switch (q3Payload.typ) {
    case "PayloadMessprotokoll":
      result = await handleJobMessprotokoll(job.id, q3Payload.payload);
      break;
    case "PayloadListeNullwerte":
      result = await handleJobListeNullwerte(job.id, q3Payload.payload);
      break;
    case "PayloadListeMesswerte":
      result = await handleJobListeMesswerte(job.id, q3Payload.payload);
      break;
  }

  // await sleep(2000);
  return result;
}

export async function runWorker() {
  const worker = new Worker<Queue3Payload, void, string>(
    QUEUE_CREATE_PDF_JUST_IN_TIME,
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
