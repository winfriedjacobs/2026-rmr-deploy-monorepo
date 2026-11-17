"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const convert_1 = __importStar(require("./convert"));
(0, vitest_1.describe)("paramsAreValidDateValues", () => {
    (0, vitest_1.it)("validates correct date and time parameters", () => {
        (0, vitest_1.expect)((0, convert_1.default)({
            year: 2024,
            month: 2,
            day: 29,
            hour: 14,
            minute: 30,
            second: 45,
        })).toBe(true);
        (0, vitest_1.expect)((0, convert_1.default)({
            month: 12,
            day: 31,
            hour: 23,
            minute: 59,
            second: 59.999,
        })).toBe(true);
    });
    (0, vitest_1.it)("rejects invalid month values", () => {
        (0, vitest_1.expect)((0, convert_1.default)({
            month: 0,
            day: 15,
            hour: 10,
            minute: 0,
            second: 0,
        })).toBe(false);
        (0, vitest_1.expect)((0, convert_1.default)({
            month: 13,
            day: 15,
            hour: 10,
            minute: 0,
            second: 0,
        })).toBe(false);
    });
    (0, vitest_1.it)("rejects invalid hour, minute, second values", () => {
        (0, vitest_1.expect)((0, convert_1.default)({
            month: 5,
            day: 15,
            hour: 24,
            minute: 0,
            second: 0,
        })).toBe(false);
        (0, vitest_1.expect)((0, convert_1.default)({
            month: 5,
            day: 15,
            hour: 12,
            minute: 60,
            second: 0,
        })).toBe(false);
        (0, vitest_1.expect)((0, convert_1.default)({
            month: 5,
            day: 15,
            hour: 12,
            minute: 30,
            second: 60,
        })).toBe(false);
        (0, vitest_1.expect)((0, convert_1.default)({
            month: 5,
            day: 15,
            hour: 12,
            minute: 30,
            second: -1,
        })).toBe(false);
    });
    (0, vitest_1.it)("handles days in month and leap years accurately", () => {
        // Non leap year Feb 29
        (0, vitest_1.expect)((0, convert_1.default)({
            year: 2023,
            month: 2,
            day: 29,
            hour: 0,
            minute: 0,
            second: 0,
        })).toBe(false);
        // Leap year Feb 29
        (0, vitest_1.expect)((0, convert_1.default)({
            year: 2024,
            month: 2,
            day: 29,
            hour: 0,
            minute: 0,
            second: 0,
        })).toBe(true);
        // April 31 invalid
        (0, vitest_1.expect)((0, convert_1.default)({
            year: 2024,
            month: 4,
            day: 31,
            hour: 0,
            minute: 0,
            second: 0,
        })).toBe(false);
    });
});
(0, vitest_1.describe)("makeDateFromYearMonthDayHourMinuteSecond", () => {
    (0, vitest_1.it)("constructs a valid Date object for valid inputs", () => {
        const [date, isValid] = (0, convert_1.makeDateFromYearMonthDayHourMinuteSecond)({
            year: 2024,
            month: 6,
            day: 15,
            hour: 10,
            minute: 30,
            second: 45.5,
        });
        (0, vitest_1.expect)(isValid).toBe(true);
        (0, vitest_1.expect)(date.getFullYear()).toBe(2024);
        (0, vitest_1.expect)(date.getMonth()).toBe(5);
        (0, vitest_1.expect)(date.getDate()).toBe(15);
        (0, vitest_1.expect)(date.getHours()).toBe(10);
        (0, vitest_1.expect)(date.getMinutes()).toBe(30);
        (0, vitest_1.expect)(date.getSeconds()).toBe(45);
        (0, vitest_1.expect)(date.getMilliseconds()).toBe(500);
    });
    (0, vitest_1.it)("returns invalid status for overflowing/invalid date parameters", () => {
        const [date, isValid] = (0, convert_1.makeDateFromYearMonthDayHourMinuteSecond)({
            year: 2024,
            month: 6,
            day: 31, // June has 30 days
            hour: 10,
            minute: 30,
            second: 0,
        });
        (0, vitest_1.expect)(isValid).toBe(false);
        (0, vitest_1.expect)(Number.isNaN(date.getTime())).toBe(true);
    });
});
