"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeDownloadUrlForMessprotokoll = makeDownloadUrlForMessprotokoll;
exports.makeDownloadUrlForListeNullwerte = makeDownloadUrlForListeNullwerte;
exports.makeDownloadUrlForListeMesswerte = makeDownloadUrlForListeMesswerte;
const paths_1 = require("@packages/shared/common/constants/paths");
const pdfPaths_1 = require("./pdfPaths");
function makeDownloadUrlForMessprotokoll(dmsOrSdm, messung) {
    // const messstelle = messung[0];
    // const messungDateTime = toLocalISOStringWithOffset(messung[1]);
    // const url = `/download/pdfs/${messtyp.toLowerCase()}/${messstelle}/${messungDateTime}.pdf`;
    // const downloadFilename = `${messtyp.toLowerCase()}_${messstelle}_${messungDateTime}.pdf`;
    const { path: _, filename, pathFilename, } = (0, pdfPaths_1.makePathAndPathFilenameForMessprotokoll)(dmsOrSdm, messung);
    const downloadFilename = filename || "no_filename.pdf";
    const url = `${paths_1.PATH_PREFIX_DOWNLOAD}/${pathFilename}`;
    return [url, downloadFilename];
}
function makeDownloadUrlForListeNullwerte(messstellenRangeWithRegion) {
    // const messstelle = messung[0];
    // const messungDateTime = toLocalISOStringWithOffset(messung[1]);
    // const url = `/download/pdfs/${messtyp.toLowerCase()}/${messstelle}/${messungDateTime}.pdf`;
    // const downloadFilename = `${messtyp.toLowerCase()}_${messstelle}_${messungDateTime}.pdf`;
    const { path: _, filename, pathFilename, } = (0, pdfPaths_1.makePathAndPathFilenameForListeNullwerte)(messstellenRangeWithRegion);
    const downloadFilename = filename || "no_filename.pdf";
    const url = `${paths_1.PATH_PREFIX_DOWNLOAD}/${pathFilename}`;
    return [url, downloadFilename];
}
function makeDownloadUrlForListeMesswerte(messstellenRangeWithRegion) {
    const { path: _, filename, pathFilename, } = (0, pdfPaths_1.makePathAndPathFilenameForListeMesswerte)(messstellenRangeWithRegion);
    const downloadFilename = filename || "no_filename.pdf";
    const url = `${paths_1.PATH_PREFIX_DOWNLOAD}/${pathFilename}`;
    return [url, downloadFilename];
}
