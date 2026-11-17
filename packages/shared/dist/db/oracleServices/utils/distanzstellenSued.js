"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.distanzstellenSuedBindNames = distanzstellenSuedBindNames;
exports.distanzstellenSuedParams = distanzstellenSuedParams;
const regions_1 = require("@packages/shared/common/constants/regions");
// local constant and helper function
const paramPrefix = "distanzstelleSued";
function makeParameterName(index) {
    return `${paramPrefix}${index}`;
}
// exports
/**
 * Generates a comma-separated string of placeholder names for the "Süd" region "Distanz"-measurement points.
 * Each placeholder name is prefixed with a colon (":") and follows the pattern "distanzstelleSued{index}"
 * where {index} is the position of the measurement point within the region.
 *
 * The result is a string of placeholder names for the "Süd" region "Distanz"-measurement points, separated by commas,
 * and is used in an Oracle database query to bind measurement points.
 *
 * Used together with distanzsellenSuedParams to bind "Distanz"-measurement points to an Oracle database query.
 *
 * @return {string} A string of placeholder names for the "Süd" region "Distanz"-measurement points, separated by commas.
 */
function distanzstellenSuedBindNames() {
    const distanzstellenSued = regions_1.REGIONS_WITH_BORDERS_DISTANZ.Süd;
    return distanzstellenSued
        .map((_, index) => makeParameterName(index))
        .map((name) => `:${name}`)
        .join(", ");
}
/**
 * Generates and returns a set of bind parameters for the "Süd" region's "Distanz"-measurement points.
 * These are used to bind measurement points to an Oracle database query.
 *
 * Used together with distanzstellenSuedBindNames to bind "Distanz"-measurement points to an Oracle database query.
 *
 * @return {BindParameters} An object where each key is a string in the format `messstelleSued{index}`
 *                          and the value is a corresponding measurement point from the "Süd" region.
 */
function distanzstellenSuedParams() {
    const messstellenSued = regions_1.REGIONS_WITH_BORDERS_DISTANZ.Süd;
    return Object.fromEntries(messstellenSued.map((messstelle, index) => [
        makeParameterName(index),
        messstelle,
    ]));
}
