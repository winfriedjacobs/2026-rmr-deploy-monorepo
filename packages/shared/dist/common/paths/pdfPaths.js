"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFilenameForListenMesswerte = exports.createFilenameForListenNullwerte = exports.createFilenameForMessprotokoll = exports.createKeyForListenMesswerte = exports.createKeyForListenNullwerte = exports.createKeyForMessprotokoll = void 0;
exports.joinPaths = joinPaths;
exports.makePathAndPathFilenameForMessprotokoll = makePathAndPathFilenameForMessprotokoll;
exports.pathAndFilenameForMessprotokoll = pathAndFilenameForMessprotokoll;
exports.makePathAndPathFilenameForListeNullwerte = makePathAndPathFilenameForListeNullwerte;
exports.makePathAndPathFilenameForListeMesswerte = makePathAndPathFilenameForListeMesswerte;
const date_1 = require("@apps/web-rmr-pdfs/utils/date");
const dayjs_1 = __importDefault(require("dayjs"));
const paths_1 = require("../constants/paths");
const TEMPLATE_FOR_FILENAME = "YYYY-MM-DDTHH.mm.ss";
function joinPaths(...parts) {
    // we cannot use the node:paths library in the frontend!
    return parts.join("/").replace(/\/+/g, "/");
}
const createKeyForMessprotokoll = (dmsOrSdm, messung) => {
    const [messstelle, messdatumUhrzeitForFilenameOriginal] = messung;
    const messdatumUhrzeitForFilename = (0, dayjs_1.default)(messdatumUhrzeitForFilenameOriginal).format(TEMPLATE_FOR_FILENAME);
    return `${dmsOrSdm}_${messstelle}_${messdatumUhrzeitForFilename}`;
};
exports.createKeyForMessprotokoll = createKeyForMessprotokoll;
const createKeyForListenNullwerte = (messstellenRange) => {
    const { messtyp, von, bis } = messstellenRange;
    return `nullwerte-${messtyp}-${von}-${bis}`;
};
exports.createKeyForListenNullwerte = createKeyForListenNullwerte;
const createKeyForListenMesswerte = (messstellenRange) => {
    const { messtyp, von, bis, fromDate } = messstellenRange;
    let result = `messwerte-${messtyp}-${von}-${bis}`; // ${strFromDate}
    if (fromDate) {
        // In the next line, we do not use toLocalISOStringWithOffset(), because fromDate represents only the date part
        //  and not the time part.
        const postfix = (0, date_1.toLocalDateString)(fromDate).replace(/:/g, "."); // replace all colons with dots;
        result += `_fromDate-${postfix}`;
    }
    return result;
};
exports.createKeyForListenMesswerte = createKeyForListenMesswerte;
const createFilenameForMessprotokoll = (dmsOrSdm, messung) => {
    const keyForMessung = (0, exports.createKeyForMessprotokoll)(dmsOrSdm, messung);
    return `${keyForMessung}.pdf`;
};
exports.createFilenameForMessprotokoll = createFilenameForMessprotokoll;
const createFilenameForListenNullwerte = (messstellenRange) => {
    // throw new Error("HIER");
    const keyForMessung = (0, exports.createKeyForListenNullwerte)(messstellenRange);
    return `${keyForMessung}.pdf`;
};
exports.createFilenameForListenNullwerte = createFilenameForListenNullwerte;
const createFilenameForListenMesswerte = (messstellenRange) => {
    const keyForMessung = (0, exports.createKeyForListenMesswerte)(messstellenRange);
    return `${keyForMessung}.pdf`;
};
exports.createFilenameForListenMesswerte = createFilenameForListenMesswerte;
function makePathAndPathFilenameForMessprotokoll(dmsOrSdm, messung) {
    // throw new Error("HIER2");
    const [messstelle, _messdatumUhrzeit] = messung;
    const filename = (0, exports.createFilenameForMessprotokoll)(dmsOrSdm, messung);
    const path = joinPaths(paths_1.pathToPdfMessprotokolle, dmsOrSdm.toLowerCase(), `${messstelle}`);
    const pathFilename = joinPaths(path, filename);
    return { path, filename, pathFilename };
}
function pathAndFilenameForMessprotokoll(dmsOrSdm, messstelle, messDatum, messUhrzeit) {
    const messdatumUhrzeitForFilename = (0, dayjs_1.default)(`${messDatum} ${messUhrzeit}`, //  messDatum and messUhrzeit are of formats "DD.MM.YYYY" and "HH:mm:ss"
    "DD.MM.YYYY HH:mm:ss").toDate();
    const messung = [
        Number(messstelle),
        messdatumUhrzeitForFilename,
    ];
    return makePathAndPathFilenameForMessprotokoll(dmsOrSdm, messung);
}
function makePathAndPathFilenameForListeNullwerte(messstellenRange) {
    console.log(messstellenRange);
    const { messtyp } = messstellenRange;
    const outputPath = joinPaths(paths_1.pathToPdfListenNullwerte, messtyp.toLowerCase());
    const filename = (0, exports.createFilenameForListenNullwerte)(messstellenRange);
    const pathFilename = joinPaths(outputPath, filename);
    return { path: outputPath, filename, pathFilename };
}
function makePathAndPathFilenameForListeMesswerte(messstellenRange) {
    const { messtyp } = messstellenRange;
    const outputPath = joinPaths(paths_1.pathToPdfListenMesswerte, messtyp.toLowerCase());
    const filename = (0, exports.createFilenameForListenMesswerte)(messstellenRange);
    const pathFilename = joinPaths(outputPath, filename);
    return { path: outputPath, filename, pathFilename };
}
