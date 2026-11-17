import { o as __toESM } from "../_runtime.mjs";
import { n as createServerFn } from "./ssr.mjs";
import { t as createDbService } from "./dbService-Bugy5AZg.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as require_lodash } from "../_libs/lodash.mjs";
import { t as createServerRpc } from "./createServerRpc-CC5qroY7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/listen-messwerte-C4cWnYI5.js
var import_lodash = /* @__PURE__ */ __toESM(require_lodash());
var fetchMesswerteDistanzstellenForRegionServerFn_createServerFn_handler = createServerRpc({
	id: "33e0bd59b4ed6d8914d772e0fd6410252732b9c7580e08953b81236a4e2accb8",
	name: "fetchMesswerteDistanzstellenForRegionServerFn",
	filename: "src/api/listen-messwerte.ts"
}, (opts) => fetchMesswerteDistanzstellenForRegionServerFn.__executeServer(opts));
var fetchMesswerteDistanzstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator((options) => options).handler(fetchMesswerteDistanzstellenForRegionServerFn_createServerFn_handler, async ({ data: { region } }) => {
	if (import_lodash.default.isNil(region)) return [];
	return await (await createDbService()).fetchMesswerteDistanzstellenForRegionFromDb(region);
});
var fetchMesswerteDistanzStellenForRangeServerFn_createServerFn_handler = createServerRpc({
	id: "09262ffce412b255352717eb656a18844f3b2db0033c145aed832a6ff7e12562",
	name: "fetchMesswerteDistanzStellenForRangeServerFn",
	filename: "src/api/listen-messwerte.ts"
}, (opts) => fetchMesswerteDistanzStellenForRangeServerFn.__executeServer(opts));
var fetchMesswerteDistanzStellenForRangeServerFn = createServerFn().middleware([authMiddleware]).validator((distanzstellenRangeWithRegionAndFromDate) => distanzstellenRangeWithRegionAndFromDate).handler(fetchMesswerteDistanzStellenForRangeServerFn_createServerFn_handler, async ({ data: distanzstellenRangeWithRegionAndFromDate }) => {
	return await (await createDbService()).fetchMesswerteDistanzForRange(distanzstellenRangeWithRegionAndFromDate);
});
var fetchMesswerteMessstellenForRangeServerFn_createServerFn_handler = createServerRpc({
	id: "3008a9f8bf03674b1b5f0172d827ef4b8e5e1450933b533bfeea9778b6de8803",
	name: "fetchMesswerteMessstellenForRangeServerFn",
	filename: "src/api/listen-messwerte.ts"
}, (opts) => fetchMesswerteMessstellenForRangeServerFn.__executeServer(opts));
var fetchMesswerteMessstellenForRangeServerFn = createServerFn().middleware([authMiddleware]).validator((messstellenRangeWithRegionAndFromDate) => messstellenRangeWithRegionAndFromDate).handler(fetchMesswerteMessstellenForRangeServerFn_createServerFn_handler, async ({ data: messstellenRangeWithRegionAndFromDate }) => {
	return await (await createDbService()).fetchProtokollMessungenForRange(messstellenRangeWithRegionAndFromDate, true);
});
var fetchMesswerteMessstellenForRegionServerFn_createServerFn_handler = createServerRpc({
	id: "911977916f483787612af74bc3ecf716981166ec40d1121edf4c85d25e214470",
	name: "fetchMesswerteMessstellenForRegionServerFn",
	filename: "src/api/listen-messwerte.ts"
}, (opts) => fetchMesswerteMessstellenForRegionServerFn.__executeServer(opts));
var fetchMesswerteMessstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator((options) => options).handler(fetchMesswerteMessstellenForRegionServerFn_createServerFn_handler, async ({ data: { messtyp, region } }) => {
	if (import_lodash.default.isNil(messtyp) || import_lodash.default.isNil(region)) return [];
	return await (await createDbService()).fetchProtokollMessstellenForRegionFromDb(messtyp, region);
});
//#endregion
export { fetchMesswerteDistanzStellenForRangeServerFn_createServerFn_handler, fetchMesswerteDistanzstellenForRegionServerFn_createServerFn_handler, fetchMesswerteMessstellenForRangeServerFn_createServerFn_handler, fetchMesswerteMessstellenForRegionServerFn_createServerFn_handler };
