import { connection } from "@apps/worker/queues/connection.ts";
import { Queue, QueueEvents } from "bullmq";
import { QUEUE_CREATE_PDF_JUST_IN_TIME } from "../constants";
import type { Queue3Payload, Queue3WorkerResult } from "../interfaces";
import { createJobNameListeMesswerte } from "./listenMesswerte.ts";
import { createJobNameListeNullwerte } from "./listenNullwerte.ts";
import { createJobNameMessprotokoll } from "./messprotokoll.ts";

const myQueue = new Queue(QUEUE_CREATE_PDF_JUST_IN_TIME, {
  connection,
});

export const queueEvents = new QueueEvents(QUEUE_CREATE_PDF_JUST_IN_TIME, {
  connection,
});

export async function closeMyQueue() {
  await myQueue.close();
}

function createJobName(payload: Queue3Payload) {
  switch (payload.typ) {
    case "PayloadMessprotokoll":
      return createJobNameMessprotokoll(payload.payload);
    case "PayloadListeNullwerte":
      return createJobNameListeNullwerte(payload.payload);
    case "PayloadListeMesswerte":
      return createJobNameListeMesswerte(payload.payload);
  }
}

export async function addJobToQueue3(q3Payload: Queue3Payload) {
  // returns the job
  return myQueue.add(createJobName(q3Payload), q3Payload);
}

export async function addJobToQueue3AndReturn(
  q3Payload: Queue3Payload,
): Promise<Queue3WorkerResult> {
  // 1. Add the job to the queue
  const job = await addJobToQueue3(q3Payload);
  try {
    // 2. Wait for the 'completed' event for THIS specific job
    const result: Queue3WorkerResult = await job.waitUntilFinished(
      queueEvents,
      30000,
    );
    // 3. Return the result to the client
    return result;
  } catch (error) {
    // 4. If the job fails ('failed' event)
    // throw new Error(`Job processing failed: ${error}`);
    // TODO: log it somewhere
    return {
      status: "error",
      message: `Job Verarbeitung ${job.id} fehlgeschlagen: ${error}`,
    };
  }
}

// Example usage: see ~/queue_job.ts
