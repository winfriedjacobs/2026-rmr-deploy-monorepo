import { n as createServerFn } from "../server.js";
import { t as createServerRpc } from "./createServerRpc-8_EHENG0.js";
import { t as createDbService } from "./dbService-PjJUjyen.js";

//#region src/api/nullwerteMessungen.ts?tss-serverfn-split
var fetchNullwerteMessstellenForRangeServerFn_createServerFn_handler = createServerRpc({
	id: "6316fe9079f7e59d3c11afa9e8e4fd7da6e31f955f44af341e14dd5316eb6047",
	name: "fetchNullwerteMessstellenForRangeServerFn",
	filename: "src/api/nullwerteMessungen.ts"
}, (opts) => fetchNullwerteMessstellenForRangeServerFn.__executeServer(opts));
var fetchNullwerteMessstellenForRangeServerFn = createServerFn().inputValidator((messstellenRange) => messstellenRange).handler(fetchNullwerteMessstellenForRangeServerFn_createServerFn_handler, async ({ data: messstellenRange }) => {
	return await (await createDbService()).fetchNullwerteMessstellenForRange(messstellenRange);
});
var fetchNullwerteMessstellenForRegionServerFn_createServerFn_handler = createServerRpc({
	id: "be8521bfd1e71965174081597be8e04f4969653e2e002bb53335c75bcddaad71",
	name: "fetchNullwerteMessstellenForRegionServerFn",
	filename: "src/api/nullwerteMessungen.ts"
}, (opts) => fetchNullwerteMessstellenForRegionServerFn.__executeServer(opts));
var fetchNullwerteMessstellenForRegionServerFn = createServerFn().inputValidator(({ typ, region }) => ({
	typ,
	region
})).handler(fetchNullwerteMessstellenForRegionServerFn_createServerFn_handler, async ({ data: { typ, region } }) => {
	if (typeof typ === "undefined" || typ === null || typeof region === "undefined" || region === null) return [];
	return await (await createDbService()).fetchNullwerteMessstellenForRegionFromDb(typ, region);
});

//#endregion
export { fetchNullwerteMessstellenForRangeServerFn_createServerFn_handler, fetchNullwerteMessstellenForRegionServerFn_createServerFn_handler };
