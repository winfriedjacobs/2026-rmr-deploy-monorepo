import { o as __toESM } from "../_runtime.mjs";
import { n as require_dayjs_min, t as require_customParseFormat } from "../_libs/dayjs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pdfPaths-Caaon_X0.js
var import_dayjs_min = /* @__PURE__ */ __toESM(require_dayjs_min());
var import_customParseFormat = /* @__PURE__ */ __toESM(require_customParseFormat());
import_dayjs_min.default.extend(import_customParseFormat.default);
import_dayjs_min.default.locale("de");
/**
* Converts a given date to an ISO string format with optional milliseconds and timezone offset.
*
* If option.withTimezone is false, the result is a local ISO string without timezone offset.
*
* @param {Date|string} [date=new Date()] - The date to be formatted. Accepts a Date object or an ISO string.
* @param {Object} [options={ withMilliseconds: false, withTimezone: false }] - Formatting options for the output string.
* @param {boolean} [options.withMilliseconds=false] - Determines whether milliseconds should be included in the output.
* @param {boolean} [options.withTimezone=true] - Determines whether the timezone offset should be included in the output.
* @return {string} The formatted ISO string representing the date, adjusted based on the specified options.
*/
function toLocalISOStringWithOffset(date = /* @__PURE__ */ new Date(), options = {
	withMilliseconds: false,
	withTimezone: false
}) {
	const { withMilliseconds = false, withTimezone = true } = options;
	const postfix = withTimezone ? "Z" : "";
	const formatString = withMilliseconds ? `YYYY-MM-DDTHH:mm:ss.SSS${postfix}` : `YYYY-MM-DDTHH:mm:ss${postfix}`;
	return (0, import_dayjs_min.default)(date).format(formatString);
}
function toLocalDateString(date) {
	return (0, import_dayjs_min.default)(date).format("YYYY-MM-DD");
}
function dayDateFormatForUI(date) {
	const DATE_FORMAT = "DD.MM.YYYY";
	if (!date) return "";
	return (0, import_dayjs_min.default)(date).locale("de").format(DATE_FORMAT);
}
var pathToPdfDocs = "./pdfs";
var pathToPdfMessprotokolle = `${pathToPdfDocs}/messprotokolle`;
var pathToPdfListenNullwerte = `${pathToPdfDocs}/listen-nullwerte`;
var pathToPdfListenMesswerte = `${pathToPdfDocs}/listen-messwerte`;
var PATH_PREFIX_DOWNLOAD = "/download";
var PATH_PREFIX_MESSPROTOKOLLE_BLANKO = "/messprotokolle/blanko";
var TEMPLATE_FOR_FILENAME = "YYYY-MM-DDTHH.mm.ss";
function joinPaths(...parts) {
	return parts.join("/").replace(/\/+/g, "/");
}
var createKeyForMessprotokoll = (dmsOrSdm, messung) => {
	const [messstelle, messdatumUhrzeitForFilenameOriginal] = messung;
	return `${dmsOrSdm}_${messstelle}_${(0, import_dayjs_min.default)(messdatumUhrzeitForFilenameOriginal).format(TEMPLATE_FOR_FILENAME)}`;
};
var createKeyForListenNullwerte = (messstellenRange) => {
	const { messtyp, von, bis } = messstellenRange;
	return `nullwerte-${messtyp}-${von}-${bis}`;
};
var createKeyForListenMesswerte = (messstellenRange) => {
	const { messtyp, von, bis, fromDate } = messstellenRange;
	let result = `messwerte-${messtyp}-${von}-${bis}`;
	if (fromDate) {
		const postfix = toLocalDateString(fromDate).replace(/:/g, ".");
		result += `_fromDate-${postfix}`;
	}
	return result;
};
var createFilenameForMessprotokoll = (dmsOrSdm, messung) => {
	return `${createKeyForMessprotokoll(dmsOrSdm, messung)}.pdf`;
};
var createFilenameForListenNullwerte = (messstellenRange) => {
	return `${createKeyForListenNullwerte(messstellenRange)}.pdf`;
};
var createFilenameForListenMesswerte = (messstellenRange) => {
	return `${createKeyForListenMesswerte(messstellenRange)}.pdf`;
};
function makePathAndPathFilenameForMessprotokoll(dmsOrSdm, messung) {
	const [messstelle, _messdatumUhrzeit] = messung;
	const filename = createFilenameForMessprotokoll(dmsOrSdm, messung);
	const path = joinPaths(pathToPdfMessprotokolle, dmsOrSdm.toLowerCase(), `${messstelle}`);
	return {
		path,
		filename,
		pathFilename: joinPaths(path, filename)
	};
}
function makePathAndPathFilenameForListeNullwerte(messstellenRange) {
	console.log(messstellenRange);
	const { messtyp } = messstellenRange;
	const outputPath = joinPaths(pathToPdfListenNullwerte, messtyp.toLowerCase());
	const filename = createFilenameForListenNullwerte(messstellenRange);
	return {
		path: outputPath,
		filename,
		pathFilename: joinPaths(outputPath, filename)
	};
}
function makePathAndPathFilenameForListeMesswerte(messstellenRange) {
	const { messtyp } = messstellenRange;
	const outputPath = joinPaths(pathToPdfListenMesswerte, messtyp.toLowerCase());
	const filename = createFilenameForListenMesswerte(messstellenRange);
	return {
		path: outputPath,
		filename,
		pathFilename: joinPaths(outputPath, filename)
	};
}
//#endregion
export { createKeyForMessprotokoll as a, makePathAndPathFilenameForListeNullwerte as c, createKeyForListenNullwerte as i, makePathAndPathFilenameForMessprotokoll as l, PATH_PREFIX_MESSPROTOKOLLE_BLANKO as n, dayDateFormatForUI as o, createKeyForListenMesswerte as r, makePathAndPathFilenameForListeMesswerte as s, PATH_PREFIX_DOWNLOAD as t, toLocalISOStringWithOffset as u };
