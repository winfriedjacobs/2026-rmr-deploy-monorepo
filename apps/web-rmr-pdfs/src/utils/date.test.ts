import { describe, expect, test } from "vitest";
import { toLocalISOStringWithOffset } from "../utils/date";

describe("toLocalISOStringWithOffset", () => {
  test("should return ISO string without milliseconds when withMilliseconds is false", () => {
    const date = new Date("2023-03-15T10:20:30Z");
    const result = toLocalISOStringWithOffset(date, {
      withMilliseconds: false,
    });
    expect(result).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2})$/,
    );
  });

  test("should return ISO string with milliseconds when withMilliseconds is true", () => {
    const date = new Date("2023-03-15T10:20:30.123Z");
    const result = toLocalISOStringWithOffset(date, { withMilliseconds: true });
    expect(result).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}(Z|[+-]\d{2}:?\d{2})$/,
    );
  });

  test("should return ISO string with timezone when withTimezone is true", () => {
    const date = new Date("2023-03-15T10:20:30Z");
    const result = toLocalISOStringWithOffset(date, { withTimezone: true });
    expect(result).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2})$/,
    );
  });

  test("should return ISO string without timezone when withTimezone is false", () => {
    const date = new Date("2023-03-15T10:20:30Z");
    const result = toLocalISOStringWithOffset(date, { withTimezone: false });
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/);
  });

  test("should return ISO string with milliseconds and timezone when both options are true", () => {
    const date = new Date("2023-03-15T10:20:30.123Z");
    const result = toLocalISOStringWithOffset(date, {
      withMilliseconds: true,
      withTimezone: true,
    });
    expect(result).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}(Z|[+-]\d{2}:?\d{2})$/,
    );
  });

  test("should return ISO string with milliseconds but without timezone", () => {
    const date = new Date("2023-03-15T10:20:30.123Z");
    const result = toLocalISOStringWithOffset(date, {
      withMilliseconds: true,
      withTimezone: false,
    });
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}$/);
  });

  test("should handle string input and convert to ISO string without milliseconds", () => {
    const dateString = "2023-03-15T10:20:30Z";
    const result = toLocalISOStringWithOffset(dateString, {
      withMilliseconds: false,
    });
    expect(result).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2})$/,
    );
  });

  test("should handle string input and convert to ISO string with milliseconds", () => {
    const dateString = "2023-03-15T10:20:30.123Z";
    const result = toLocalISOStringWithOffset(dateString, {
      withMilliseconds: true,
    });
    expect(result).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}(Z|[+-]\d{2}:?\d{2})$/,
    );
  });

  test("should default to current date when no date is provided", () => {
    const result = toLocalISOStringWithOffset();
    expect(result).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2})?$/,
    );
  });

  test("should default to current date with milliseconds when no date is provided and withMilliseconds is true", () => {
    const result = toLocalISOStringWithOffset(undefined, {
      withMilliseconds: true,
    });
    expect(result).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}(Z|[+-]\d{2}:?\d{2})?$/,
    );
  });
});
