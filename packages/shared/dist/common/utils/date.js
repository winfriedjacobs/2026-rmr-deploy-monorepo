"use strict";
var __importDefault =
	(this && this.__importDefault) ||
	function (mod) {
		return mod && mod.__esModule ? mod : { default: mod };
	};
Object.defineProperty(exports, "__esModule", { value: true });
exports.toSQLiteString = toSQLiteString;
const dayjs_1 = __importDefault(require("dayjs"));
const customParseFormat_1 = __importDefault(
	require("dayjs/plugin/customParseFormat"),
);
require("dayjs/locale/de");
dayjs_1.default.extend(customParseFormat_1.default);
dayjs_1.default.locale("de");
function toSQLiteString(date = new Date()) {
	const formatString = "YYYY-MM-DD HH:mm:ss";
	return (0, dayjs_1.default)(date).format(formatString);
}
