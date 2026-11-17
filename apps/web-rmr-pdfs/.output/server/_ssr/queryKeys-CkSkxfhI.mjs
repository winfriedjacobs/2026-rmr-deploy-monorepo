//#region node_modules/.nitro/vite/services/ssr/assets/queryKeys-CkSkxfhI.js
var protokollMessstellenKeys = {
	messtyp: (nameQueryFn, messtyp) => [nameQueryFn, messtyp],
	messtyp_region: (nameQueryFn, messtyp, region) => [
		nameQueryFn,
		messtyp || "xxx",
		"region",
		region || "xxx"
	],
	messtyp_range: (nameQueryFn, messstellenRange) => [
		nameQueryFn,
		messstellenRange.messtyp || "xxx",
		"range",
		messstellenRange.von,
		messstellenRange.bis,
		"fromDate",
		messstellenRange.fromDate || ""
	]
};
//#endregion
export { protokollMessstellenKeys as t };
