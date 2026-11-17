import { describe, expect, it } from "vitest";
import paramsAreValidDateValues, {
  makeDateFromYearMonthDayHourMinuteSecond,
} from "./convert";

describe("paramsAreValidDateValues", () => {
  it("validates correct date and time parameters", () => {
    expect(
      paramsAreValidDateValues({
        year: 2024,
        month: 2,
        day: 29,
        hour: 14,
        minute: 30,
        second: 45,
      }),
    ).toBe(true);

    expect(
      paramsAreValidDateValues({
        month: 12,
        day: 31,
        hour: 23,
        minute: 59,
        second: 59.999,
      }),
    ).toBe(true);
  });

  it("rejects invalid month values", () => {
    expect(
      paramsAreValidDateValues({
        month: 0,
        day: 15,
        hour: 10,
        minute: 0,
        second: 0,
      }),
    ).toBe(false);

    expect(
      paramsAreValidDateValues({
        month: 13,
        day: 15,
        hour: 10,
        minute: 0,
        second: 0,
      }),
    ).toBe(false);
  });

  it("rejects invalid hour, minute, second values", () => {
    expect(
      paramsAreValidDateValues({
        month: 5,
        day: 15,
        hour: 24,
        minute: 0,
        second: 0,
      }),
    ).toBe(false);

    expect(
      paramsAreValidDateValues({
        month: 5,
        day: 15,
        hour: 12,
        minute: 60,
        second: 0,
      }),
    ).toBe(false);

    expect(
      paramsAreValidDateValues({
        month: 5,
        day: 15,
        hour: 12,
        minute: 30,
        second: 60,
      }),
    ).toBe(false);

    expect(
      paramsAreValidDateValues({
        month: 5,
        day: 15,
        hour: 12,
        minute: 30,
        second: -1,
      }),
    ).toBe(false);
  });

  it("handles days in month and leap years accurately", () => {
    // Non leap year Feb 29
    expect(
      paramsAreValidDateValues({
        year: 2023,
        month: 2,
        day: 29,
        hour: 0,
        minute: 0,
        second: 0,
      }),
    ).toBe(false);

    // Leap year Feb 29
    expect(
      paramsAreValidDateValues({
        year: 2024,
        month: 2,
        day: 29,
        hour: 0,
        minute: 0,
        second: 0,
      }),
    ).toBe(true);

    // April 31 invalid
    expect(
      paramsAreValidDateValues({
        year: 2024,
        month: 4,
        day: 31,
        hour: 0,
        minute: 0,
        second: 0,
      }),
    ).toBe(false);
  });
});

describe("makeDateFromYearMonthDayHourMinuteSecond", () => {
  it("constructs a valid Date object for valid inputs", () => {
    const [date, isValid] = makeDateFromYearMonthDayHourMinuteSecond({
      year: 2024,
      month: 6,
      day: 15,
      hour: 10,
      minute: 30,
      second: 45.5,
    });

    expect(isValid).toBe(true);
    expect(date.getFullYear()).toBe(2024);
    expect(date.getMonth()).toBe(5);
    expect(date.getDate()).toBe(15);
    expect(date.getHours()).toBe(10);
    expect(date.getMinutes()).toBe(30);
    expect(date.getSeconds()).toBe(45);
    expect(date.getMilliseconds()).toBe(500);
  });

  it("returns invalid status for overflowing/invalid date parameters", () => {
    const [date, isValid] = makeDateFromYearMonthDayHourMinuteSecond({
      year: 2024,
      month: 6,
      day: 31, // June has 30 days
      hour: 10,
      minute: 30,
      second: 0,
    });

    expect(isValid).toBe(false);
    expect(Number.isNaN(date.getTime())).toBe(true);
  });
});
