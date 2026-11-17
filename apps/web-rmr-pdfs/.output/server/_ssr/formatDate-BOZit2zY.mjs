import { o as __toESM } from "../_runtime.mjs";
import { n as require_dayjs_min, t as require_customParseFormat } from "../_libs/dayjs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/formatDate-BOZit2zY.js
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min());
var import_customParseFormat = /* @__PURE__ */ __toESM(require_customParseFormat());
import_dayjs_min.default.extend(import_customParseFormat.default);
import_dayjs_min.default.locale("de");
function convertDateToFormattedString(aDate, default_ = "", onlyDate = false, withSeconds = false) {
	let result = default_;
	if (aDate) {
		const datumRaw = (0, import_dayjs_min.default)(aDate);
		if (datumRaw.isValid()) {
			const formatString = onlyDate ? "DD.MM.YYYY" : withSeconds ? "DD.MM.YYYY HH:mm:ss" : "DD.MM.YYYY HH:mm";
			result = datumRaw.format(formatString);
		}
	}
	return result;
}
function toSQLiteString(date = /* @__PURE__ */ new Date()) {
	return (0, import_dayjs_min.default)(date).format("YYYY-MM-DD HH:mm:ss");
}
//#endregion
export { toSQLiteString as n, convertDateToFormattedString as t };
