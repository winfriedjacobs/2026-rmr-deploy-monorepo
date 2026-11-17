import { Queue } from "bullmq";
import { connection } from "../connection";
import { QUEUE_UPDATE_PDFS_FOR_MESSSTELLE } from "./constants";
import type { Queue2Payload } from "./interfaces";

const myQueue = new Queue(QUEUE_UPDATE_PDFS_FOR_MESSSTELLE, { connection });

export async function closeMyQueue() {
  await myQueue.close();
}

function createJobName(payload: Queue2Payload) {
  return `${payload.updateType}-${payload.dmsOrSdm}-${payload.messstelle}`;
}

export async function addJobToUpdatePdfsForMessstelle(payload: Queue2Payload) {
  await myQueue.add(createJobName(payload), payload);
}

// Example usage:
// await addJobToUpdatePdfsForMessstelle(8001, "DMS");
// await addJobToUpdatePdfsForMessstelle(8001, "SDM");
// console.log("Fertig.");
