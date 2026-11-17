import { o as __toESM } from "../_runtime.mjs";
import { n as createServerFn } from "./ssr.mjs";
import { t as createDbService } from "./dbService-Bugy5AZg.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as require_lodash } from "../_libs/lodash.mjs";
import { t as createServerRpc } from "./createServerRpc-CC5qroY7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messprotokolle-DcNlqSS5.js
var import_lodash = /* @__PURE__ */ __toESM(require_lodash());
var fetchMessungenServerFn_createServerFn_handler = createServerRpc({
	id: "893c5b50d3571cb431f4d51e53dbbe5d8ac32878c4dca29bce5a0a5d3a510f98",
	name: "fetchMessungenServerFn",
	filename: "src/api/messprotokolle.ts"
}, (opts) => fetchMessungenServerFn.__executeServer(opts));
var fetchMessungenServerFn = createServerFn().middleware([authMiddleware]).validator(({ messtyp, messstelle }) => ({
	messtyp,
	messstelle
})).handler(fetchMessungenServerFn_createServerFn_handler, async ({ data: { messtyp, messstelle } }) => {
	return await (await createDbService()).fetchMessungenFromDb(messtyp, messstelle);
});
var fetchProtokolleMessstellenForRegionServerFn_createServerFn_handler = createServerRpc({
	id: "e74ba350e10e6b6685e94da9c262b9909a0ceca069cffe2f024c504d0c7672e6",
	name: "fetchProtokolleMessstellenForRegionServerFn",
	filename: "src/api/messprotokolle.ts"
}, (opts) => fetchProtokolleMessstellenForRegionServerFn.__executeServer(opts));
var fetchProtokolleMessstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator(({ messtyp, region }) => ({
	messtyp,
	region
})).handler(fetchProtokolleMessstellenForRegionServerFn_createServerFn_handler, async ({ data: { messtyp, region } }) => {
	if (import_lodash.default.isNil(region)) return [];
	return await (await createDbService()).fetchProtokollMessstellenForRegionFromDb(messtyp, region);
});
//#endregion
export { fetchMessungenServerFn_createServerFn_handler, fetchProtokolleMessstellenForRegionServerFn_createServerFn_handler };
