import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat.js";
import "dayjs/locale/de.js";
//#region ../../packages/shared/src/common/utils/date.ts
dayjs.extend(customParseFormat);
dayjs.locale("de");
function toSQLiteString(date = /* @__PURE__ */ new Date()) {
	return dayjs(date).format("YYYY-MM-DD HH:mm:ss");
}

//#endregion
export { toSQLiteString as t };
