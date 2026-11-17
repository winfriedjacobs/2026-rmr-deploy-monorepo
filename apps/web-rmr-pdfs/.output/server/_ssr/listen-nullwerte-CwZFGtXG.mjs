import { n as createServerFn } from "./ssr.mjs";
import { t as createDbService } from "./dbService-Bugy5AZg.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as createServerRpc } from "./createServerRpc-CC5qroY7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/listen-nullwerte-CwZFGtXG.js
var fetchNullwerteMessstellenForRangeServerFn_createServerFn_handler = createServerRpc({
	id: "163936df83dc05646d028d80e6c52ecf36b15cbb24ff8a990b2f1bd3c2285814",
	name: "fetchNullwerteMessstellenForRangeServerFn",
	filename: "src/api/listen-nullwerte.ts"
}, (opts) => fetchNullwerteMessstellenForRangeServerFn.__executeServer(opts));
var fetchNullwerteMessstellenForRangeServerFn = createServerFn().middleware([authMiddleware]).validator((messstellenRangeWithRegion) => messstellenRangeWithRegion).handler(fetchNullwerteMessstellenForRangeServerFn_createServerFn_handler, async ({ data: messstellenRangeWithRegion }) => {
	return await (await createDbService()).fetchNullwerteMesssungenForRange(messstellenRangeWithRegion);
});
var fetchNullwerteDistanzStellenForRangeServerFn_createServerFn_handler = createServerRpc({
	id: "1f526fc239af1610a1c2bf7d746a75abcfe8975264a8f39ff28d632bc9dcfb47",
	name: "fetchNullwerteDistanzStellenForRangeServerFn",
	filename: "src/api/listen-nullwerte.ts"
}, (opts) => fetchNullwerteDistanzStellenForRangeServerFn.__executeServer(opts));
var fetchNullwerteDistanzStellenForRangeServerFn = createServerFn().middleware([authMiddleware]).validator((distanzstellenRangeWithRegion) => distanzstellenRangeWithRegion).handler(fetchNullwerteDistanzStellenForRangeServerFn_createServerFn_handler, async ({ data: distanzstellenRangeWithRegion }) => {
	return await (await createDbService()).fetchNullwerteDistanzForRange(distanzstellenRangeWithRegion);
});
var fetchNullwerteMessstellenForRegionServerFn_createServerFn_handler = createServerRpc({
	id: "329cd5382fa773371a31a4d72f08614d11772de3afdaee087a6cd17f37929706",
	name: "fetchNullwerteMessstellenForRegionServerFn",
	filename: "src/api/listen-nullwerte.ts"
}, (opts) => fetchNullwerteMessstellenForRegionServerFn.__executeServer(opts));
var fetchNullwerteMessstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator((options) => options).handler(fetchNullwerteMessstellenForRegionServerFn_createServerFn_handler, async ({ data: { messtyp, region } }) => {
	if (typeof messtyp === "undefined" || messtyp === null || typeof region === "undefined" || region === null) return [];
	return await (await createDbService()).fetchNullwerteMessstellenForRegionFromDb(messtyp, region);
});
var fetchNullwerteDistanzstellenForRegionServerFn_createServerFn_handler = createServerRpc({
	id: "5c7b26d9c9096c5373acc6c83bf9e00f46e4994f655d4ef592aa646cb6982e1f",
	name: "fetchNullwerteDistanzstellenForRegionServerFn",
	filename: "src/api/listen-nullwerte.ts"
}, (opts) => fetchNullwerteDistanzstellenForRegionServerFn.__executeServer(opts));
var fetchNullwerteDistanzstellenForRegionServerFn = createServerFn().middleware([authMiddleware]).validator((options) => options).handler(fetchNullwerteDistanzstellenForRegionServerFn_createServerFn_handler, async ({ data: { region } }) => {
	if (typeof region === "undefined" || region === null) return [];
	return await (await createDbService()).fetchNullwerteDistanzstellenForRegionFromDb(region);
});
//#endregion
export { fetchNullwerteDistanzStellenForRangeServerFn_createServerFn_handler, fetchNullwerteDistanzstellenForRegionServerFn_createServerFn_handler, fetchNullwerteMessstellenForRangeServerFn_createServerFn_handler, fetchNullwerteMessstellenForRegionServerFn_createServerFn_handler };
