import type { DmsOrSdm } from "@packages/shared/common/constants/dmsOrSdm";
import { Queue } from "bullmq";
import { connection } from "../connection";
import { QUEUE_UPDATE_ALL_PDFS } from "./constants";
import type { Queue1Payload } from "./interfaces";

const myQueue = new Queue(QUEUE_UPDATE_ALL_PDFS, { connection });

function createJobName(payload: Queue1Payload) {
  return `${payload.dmsOrSdm}-${payload.updateType}`;
}

export async function addJobToRecreateAllPdfs(dmsOrSdm: DmsOrSdm = "DMS") {
  const payload: Queue1Payload = {
    updateType: "recreate-all",
    dmsOrSdm,
  };

  await myQueue.add(createJobName(payload), payload);
}

export async function addJobToAddMissingPdfs(dmsOrSdm: DmsOrSdm = "DMS") {
  const payload: Queue1Payload = {
    updateType: "add-missing",
    dmsOrSdm,
  };

  await myQueue.add(createJobName(payload), payload);
}

// call one of these this once per 24 hours (in the night)
// await addJobToAddMissingPdfs("DMS");
// await addJobToRecreateAllPdfs("DMS");
// console.log("Fertig.");
