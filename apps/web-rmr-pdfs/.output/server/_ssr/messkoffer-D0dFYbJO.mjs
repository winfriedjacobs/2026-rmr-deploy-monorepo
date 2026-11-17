import { o as __toESM } from "../_runtime.mjs";
import { n as createServerFn } from "./ssr.mjs";
import { t as createDbService } from "./dbService-Bugy5AZg.mjs";
import { t as authMiddleware } from "./authMiddleware-gtUzO4SW.mjs";
import { t as require_lodash } from "../_libs/lodash.mjs";
import { t as createServerRpc } from "./createServerRpc-CC5qroY7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messkoffer-D0dFYbJO.js
var import_lodash = /* @__PURE__ */ __toESM(require_lodash());
var selectMessstellenWithoutNullwerteDMSServerFn_createServerFn_handler = createServerRpc({
	id: "d4a575eee36e480a1c24e4229d5dcfef1c916908db8e182e957b38fd25797cdf",
	name: "selectMessstellenWithoutNullwerteDMSServerFn",
	filename: "src/api/messkoffer.ts"
}, (opts) => selectMessstellenWithoutNullwerteDMSServerFn.__executeServer(opts));
var selectMessstellenWithoutNullwerteDMSServerFn = createServerFn().middleware([authMiddleware]).validator((messstellen) => messstellen).handler(selectMessstellenWithoutNullwerteDMSServerFn_createServerFn_handler, async ({ data: messstellen }) => {
	const distinctMessstellen = [...new Set(messstellen)].sort();
	const batches = import_lodash.default.chunk(distinctMessstellen, 10);
	const dbService = await createDbService();
	let messstellenWithNullwerteDMS = /* @__PURE__ */ new Set();
	for (const bMessstellen of batches) {
		const bSelected = await dbService.selectMessstellenWithNullwerteDMSRecords(bMessstellen);
		messstellenWithNullwerteDMS = messstellenWithNullwerteDMS.union(bSelected);
	}
	return new Set(distinctMessstellen).difference(messstellenWithNullwerteDMS);
});
var serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit_createServerFn_handler = createServerRpc({
	id: "c11d92c2ba2dcefce62327010474acf1f91fcdeb96ac66ebe7b6e3e129fcb89b",
	name: "serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit",
	filename: "src/api/messkoffer.ts"
}, (opts) => serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit.__executeServer(opts));
var serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit = createServerFn().middleware([authMiddleware]).validator((selectMessungen) => selectMessungen).handler(serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit_createServerFn_handler, async ({ data: selectMessungen }) => {
	const dbService = await createDbService();
	const arrResult = [];
	for (const selectMessung of selectMessungen) {
		const result = import_lodash.default.isNil(selectMessung) ? null : await dbService.selectDmsMessungHavingSameIdenticalMessstelleAndMessdatumUhrzeit(selectMessung);
		arrResult.push(result);
	}
	return arrResult;
});
//#endregion
export { selectMessstellenWithoutNullwerteDMSServerFn_createServerFn_handler, serverFnSelectDmsMessungenHavingSameIdenticalMessstelleAndMessdatumUhrzeit_createServerFn_handler };
