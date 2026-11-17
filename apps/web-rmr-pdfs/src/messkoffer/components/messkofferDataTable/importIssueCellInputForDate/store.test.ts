import { describe, expect, it } from "bun:test";

import { createImportIssueCellDateStore } from "~/messkoffer/components/messkofferDataTable/importIssueCellInputForDate/store";

describe("createImportIssueCellDateStore", () => {
  it("should preserve hours, minutes and seconds when setDate is called", () => {
    const store = createImportIssueCellDateStore();

    // Set initial hours, minutes, seconds
    store.getState().setHours("14");
    store.getState().setMinutes("35");
    store.getState().setSeconds("42");

    // Call setDate
    const newDate = new Date(2026, 8, 28);
    store.getState().setDate(newDate);

    const state = store.getState();
    expect(state.hours).toBe("14");
    expect(state.minutes).toBe("35");
    expect(state.seconds).toBe("42");
    expect(state.date).toEqual(newDate);
    expect(state.resultingDate?.getHours()).toBe(14);
    expect(state.resultingDate?.getMinutes()).toBe(35);
    expect(state.resultingDate?.getSeconds()).toBe(42);
  });

  it("should create independent store instances that do not share state", () => {
    const store1 = createImportIssueCellDateStore();
    const store2 = createImportIssueCellDateStore();

    const date1 = new Date(2026, 8, 28, 10, 15, 30);
    store1.getState().setDate(date1);
    store1.getState().setHours("10");
    store1.getState().setMinutes("15");
    store1.getState().setSeconds("30");

    expect(store1.getState().date).toEqual(date1);
    expect(store1.getState().hours).toBe("10");
    expect(store1.getState().minutes).toBe("15");
    expect(store1.getState().seconds).toBe("30");

    expect(store2.getState().date).toBeUndefined();
    expect(store2.getState().hours).toBe("00");
    expect(store2.getState().minutes).toBe("00");
    expect(store2.getState().seconds).toBe("00");
    expect(store2.getState().resultingDate).toBeUndefined();
  });

  it("should update resultingDate when time fields change", () => {
    const store = createImportIssueCellDateStore();
    const date = new Date(2026, 8, 28);
    store.getState().setDate(date);

    store.getState().setHours("18");
    expect(store.getState().resultingDate?.getHours()).toBe(18);

    store.getState().setMinutes("45");
    expect(store.getState().resultingDate?.getMinutes()).toBe(45);

    store.getState().setSeconds("20");
    expect(store.getState().resultingDate?.getSeconds()).toBe(20);
  });
});
