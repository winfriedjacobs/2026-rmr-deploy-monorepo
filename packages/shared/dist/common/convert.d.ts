import { NOT_AVAILABLE } from "../constants";
import type { BasicProtokollDMSOriginal } from "../db/interfaces/protokollDMSOriginal";
import type { BasicProtokollSDMOriginal } from "../db/interfaces/protokollSDMOriginal";
export declare function convertDateTimeFieldsOfProtokoll(sdmOrDms: BasicProtokollSDMOriginal | BasicProtokollDMSOriginal, show_NOT_AVAILABLE?: boolean): {
    Messdatum: string;
    "Mess-Uhrzeit": string;
    messdatumUhrzeitISO: string;
    NullwertMessdatum: string | typeof NOT_AVAILABLE;
};
export declare const convertTimestampToLocalForUI: (isoTimestamp: Date, withComma?: boolean) => string;
export declare const convertTimestampToLocalDay: (isoTimestamp: Date) => string;
export interface DateValueParams {
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
    year?: number;
}
/**
 * Validates individual date and time components to ensure they represent a real calendar date and time.
 * Prevents silent rollover bugs and guarantees that the values are within permissible ranges.
 */
declare function paramsAreValidDateValues({ month, day, hour, minute, second, year, }: DateValueParams): boolean;
export default paramsAreValidDateValues;
export declare function makeDateFromYearMonthDayHourMinuteSecond({ year, month, day, hour, minute, second, }: {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
}): [Date, boolean];
