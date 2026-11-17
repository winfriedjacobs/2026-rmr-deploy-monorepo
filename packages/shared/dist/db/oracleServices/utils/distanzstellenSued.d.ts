import type { BindParameters } from "oracledb";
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
export declare function distanzstellenSuedBindNames(): string;
/**
 * Generates and returns a set of bind parameters for the "Süd" region's "Distanz"-measurement points.
 * These are used to bind measurement points to an Oracle database query.
 *
 * Used together with distanzstellenSuedBindNames to bind "Distanz"-measurement points to an Oracle database query.
 *
 * @return {BindParameters} An object where each key is a string in the format `messstelleSued{index}`
 *                          and the value is a corresponding measurement point from the "Süd" region.
 */
export declare function distanzstellenSuedParams(): BindParameters;
