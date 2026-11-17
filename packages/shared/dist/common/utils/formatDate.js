"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertDateToFormattedString = convertDateToFormattedString;
exports.toSQLiteString = toSQLiteString;
const dayjs_1 = __importDefault(require("dayjs"));
const customParseFormat_1 = __importDefault(require("dayjs/plugin/customParseFormat"));
require("dayjs/locale/de");
dayjs_1.default.extend(customParseFormat_1.default);
dayjs_1.default.locale("de");
function convertDateToFormattedString(aDate, default_ = "", onlyDate = false, withSeconds = false) {
    let result = default_;
    if (aDate) {
        const datumRaw = (0, dayjs_1.default)(aDate);
        if (datumRaw.isValid()) {
            const formatString = onlyDate
                ? "DD.MM.YYYY"
                : withSeconds
                    ? "DD.MM.YYYY HH:mm:ss"
                    : "DD.MM.YYYY HH:mm";
            result = datumRaw.format(formatString);
        }
    }
    return result;
}
function toSQLiteString(date = new Date()) {
    const formatString = "YYYY-MM-DD HH:mm:ss";
    return (0, dayjs_1.default)(date).format(formatString);
}
