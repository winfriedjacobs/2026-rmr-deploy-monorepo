import { type Job, Worker, type WorkerOptions } from "bullmq";
import { connection } from "../connection";

import { QUEUE_UPDATE_ALL_PDFS } from "./constants";
import type { Queue1Payload } from "./interfaces";

const worker = new Worker<Queue1Payload, void, string>(
  QUEUE_UPDATE_ALL_PDFS,
  async (job: Job<Queue1Payload, void>) => {
    const payload: Queue1Payload = job.data;
    console.log(
      `Job ${job.id} started for ${payload.updateType} / ${payload.dmsOrSdm}`,
    );
  },
  { connection } as WorkerOptions,
);

worker.on("completed", (job) => {
  console.log(`${job.id} / ${job.id} has completed!`);
  // console.log(job.data);
});

worker.on("failed", (job, err) => {
  console.log(`${job?.id} / ${job?.id} has failed with ${err.message}`);
});
