import { Queue, QueueEvents } from "bullmq";
import IORedis from "ioredis";
import { n as createServerFn } from "../server.js";
import { t as createServerRpc } from "./createServerRpc-8_EHENG0.js";

var connection = new IORedis({
	host: process.env.REDIS_HOST ?? "localhost",
	port: parseInt(process.env.REDIS_PORT ?? "6379", 10),
	maxRetriesPerRequest: null
});
//#endregion
//#region ../worker/src/queues/queue3-create-pdf/constants.ts
var QUEUE_CREATE_PDF_JUST_IN_TIME = "create-pdf-just-in-time";
//#endregion
//#region ../worker/src/queues/queue3-create-pdf/jobs/listenNullwerte.ts
function createJobNameListeNullwerte(payload) {
	const { typ: dmsOrSdm, von, bis } = payload;
	return `${dmsOrSdm}-${von}-${bis}`;
}
//#endregion
//#region ../worker/src/queues/queue3-create-pdf/jobs/messprotokoll.ts
function createJobNameMessprotokoll(payload) {
	const { dmsOrSdm, messstelle, messdatumUhrzeit } = payload;
	return `${dmsOrSdm}-${messstelle}-${messdatumUhrzeit}`;
}
//#endregion
//#region ../worker/src/queues/queue3-create-pdf/jobs/index.ts
var myQueue = new Queue(QUEUE_CREATE_PDF_JUST_IN_TIME, { connection });
var queueEvents = new QueueEvents(QUEUE_CREATE_PDF_JUST_IN_TIME, { connection });
function createJobName(payload) {
	switch (payload.type) {
		case "PayloadMessprotokoll": return createJobNameMessprotokoll(payload.payload);
		case "PayloadListeNullwerte": return createJobNameListeNullwerte(payload.payload);
	}
}
async function addJobToQueue3(q3Payload) {
	return await myQueue.add(createJobName(q3Payload), q3Payload);
}
async function addJobToQueue3AndReturn(q3Payload) {
	const job = await addJobToQueue3(q3Payload);
	try {
		return await job.waitUntilFinished(queueEvents, 3e4);
	} catch (error) {
		return {
			status: "error",
			message: `Job Verarbeitung ${job.id} fehlgeschlagen: ${error}`
		};
	}
}
//#endregion
//#region src/api/queue3.ts?tss-serverfn-split
var addJobToQueue3ServerFn_createServerFn_handler = createServerRpc({
	id: "5e91c370ad541afaeea2a416fb1cbbdb8b9075de27efb64e0244bb8d4f5b1ef6",
	name: "addJobToQueue3ServerFn",
	filename: "src/api/queue3.ts"
}, (opts) => addJobToQueue3ServerFn.__executeServer(opts));
var addJobToQueue3ServerFn = createServerFn({ method: "POST" }).inputValidator((payload) => payload).handler(addJobToQueue3ServerFn_createServerFn_handler, async ({ data: payload }) => {
	return await addJobToQueue3AndReturn(payload);
});

//#endregion
export { addJobToQueue3ServerFn_createServerFn_handler };
