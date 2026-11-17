import { o as __toESM } from "../_runtime.mjs";
import { n as createServerFn } from "./ssr.mjs";
import { i as createKeyForListenNullwerte, r as createKeyForListenMesswerte } from "./pdfPaths-Caaon_X0.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as createServerRpc } from "./createServerRpc-CC5qroY7.mjs";
import { n as QueueEvents, r as require_built, t as Queue } from "../_libs/bullmq+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/queue3-DM56J5fg.js
var import_built = /* @__PURE__ */ __toESM(require_built());
var connectionOptions = {
	host: process.env.REDIS_HOST ?? "localhost",
	port: parseInt(process.env.REDIS_PORT ?? "6379", 10),
	maxRetriesPerRequest: null
};
var connection = new import_built.default(connectionOptions);
var QUEUE_CREATE_PDF_JUST_IN_TIME = "create-pdf-just-in-time";
function createJobNameListeMesswerte(payload) {
	return createKeyForListenMesswerte(payload);
}
function createJobNameListeNullwerte(payload) {
	return createKeyForListenNullwerte(payload);
}
function createJobNameMessprotokoll(payload) {
	const { messtyp, messstelle, messdatumUhrzeit } = payload;
	return `${messtyp}-${messstelle}-${messdatumUhrzeit}`;
}
var myQueue = new Queue(QUEUE_CREATE_PDF_JUST_IN_TIME, { connection });
var queueEvents = new QueueEvents(QUEUE_CREATE_PDF_JUST_IN_TIME, { connection });
function createJobName(payload) {
	switch (payload.typ) {
		case "PayloadMessprotokoll": return createJobNameMessprotokoll(payload.payload);
		case "PayloadListeNullwerte": return createJobNameListeNullwerte(payload.payload);
		case "PayloadListeMesswerte": return createJobNameListeMesswerte(payload.payload);
	}
}
async function addJobToQueue3(q3Payload) {
	return myQueue.add(createJobName(q3Payload), q3Payload);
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
var addJobToQueue3ServerFn_createServerFn_handler = createServerRpc({
	id: "5e91c370ad541afaeea2a416fb1cbbdb8b9075de27efb64e0244bb8d4f5b1ef6",
	name: "addJobToQueue3ServerFn",
	filename: "src/api/queue3.ts"
}, (opts) => addJobToQueue3ServerFn.__executeServer(opts));
var addJobToQueue3ServerFn = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((payload) => payload).handler(addJobToQueue3ServerFn_createServerFn_handler, async ({ data: payload }) => {
	return await addJobToQueue3AndReturn(payload);
});
//#endregion
export { addJobToQueue3ServerFn_createServerFn_handler };
