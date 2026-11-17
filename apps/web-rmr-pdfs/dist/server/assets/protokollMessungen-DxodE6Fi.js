import { n as createServerFn } from "../server.js";
import { t as createServerRpc } from "./createServerRpc-8_EHENG0.js";
import { t as createDbService } from "./dbService-PjJUjyen.js";

//#region src/api/protokollMessungen.tsx?tss-serverfn-split
var fetchMessungenServerFn_createServerFn_handler = createServerRpc({
	id: "2c6fc19fc3492d0d789f136dc345853f9879eccb08d8646ddb58b75919f4a676",
	name: "fetchMessungenServerFn",
	filename: "src/api/protokollMessungen.tsx"
}, (opts) => fetchMessungenServerFn.__executeServer(opts));
var fetchMessungenServerFn = createServerFn().inputValidator(({ typ, messstelle }) => ({
	typ,
	messstelle
})).handler(fetchMessungenServerFn_createServerFn_handler, async ({ data: { typ, messstelle } }) => {
	return await (await createDbService()).fetchMessungenFromDb(typ, messstelle);
});
var fetchProtokolleMessstellenForRegionServerFn_createServerFn_handler = createServerRpc({
	id: "a4e1f673a650518d7a73f2cb6d5229168383c38dcde6eec455685b5241535bf0",
	name: "fetchProtokolleMessstellenForRegionServerFn",
	filename: "src/api/protokollMessungen.tsx"
}, (opts) => fetchProtokolleMessstellenForRegionServerFn.__executeServer(opts));
var fetchProtokolleMessstellenForRegionServerFn = createServerFn().inputValidator(({ typ, region }) => ({
	typ,
	region
})).handler(fetchProtokolleMessstellenForRegionServerFn_createServerFn_handler, async ({ data: { typ, region } }) => {
	if (region === null || region === void 0) return [];
	const dbService = await createDbService();
	console.log("fetchProtokolleMessstellenForRegionServerFn", typ, region);
	return await dbService.fetchProtokollMessstellenForRegionFromDb(typ, region);
});

//#endregion
export { fetchMessungenServerFn_createServerFn_handler, fetchProtokolleMessstellenForRegionServerFn_createServerFn_handler };
