import { describe, expect, it, mock } from "bun:test";
import type { MesskofferError } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

mock.module("~/messkoffer/importAndStore/checkForOhneNullmessung", () => ({
  checkForOhneNullmessung: async (
    rows: MesskofferImportData[],
    errors: MesskofferError[],
  ) => [rows, errors],
}));

mock.module(
  "~/messkoffer/importAndStore/checkForMessstelleUndDatumVorhanden",
  () => ({
    checkForMessstelleUndDatumVorhanden: async (
      rows: MesskofferImportData[],
      errors: MesskofferError[],
    ) => [rows, errors],
  }),
);

import { createMesskofferDataTableStore } from "~/messkoffer/components/messkofferDataTable/store/store";
import { selectImportRows } from "~/messkoffer/importToDb/runImport";

describe("createMesskofferDataTableStore", () => {
  it("should initialize with default empty state", () => {
    const store = createMesskofferDataTableStore();
    const state = store.getState();

    expect(state.rows).toEqual([]);
    expect(state.errors).toEqual([]);
    expect(state.fixedErrorRows).toEqual([]);
    expect(state.ignoredErrorRows).toEqual([]);
  });

  it("should initialize with custom initial state if provided", () => {
    const initialRows: MesskofferImportData[] = [
      {
        Messstelle: "M1",
        MessdatumUhrzeit: new Date(2026, 0, 1),
        Messwert1: 10,
      } as unknown as MesskofferImportData,
    ];
    const store = createMesskofferDataTableStore({ rows: initialRows });
    expect(store.getState().rows).toEqual(initialRows);
  });

  it("should update rows and errors via setters", () => {
    const store = createMesskofferDataTableStore();
    const testRows: MesskofferImportData[] = [
      {
        Messstelle: "M1",
        MessdatumUhrzeit: new Date(2026, 0, 1),
      } as unknown as MesskofferImportData,
    ];
    const testErrors = [{ message: "Error" }] as unknown as MesskofferError[];

    store.getState().setRows(testRows);
    store.getState().setErrors(testErrors);

    expect(store.getState().rows).toEqual(testRows);
    expect(store.getState().errors).toEqual(testErrors);
  });

  it("should update fixedErrorRows correctly by index", () => {
    const store = createMesskofferDataTableStore();

    store.getState().updateFixedErrorRows(2, true);
    expect(store.getState().fixedErrorRows[2]).toBe(true);

    store.getState().updateFixedErrorRows(2, false);
    expect(store.getState().fixedErrorRows[2]).toBe(false);
  });

  it("should update ignoredErrorRows correctly by index", () => {
    const store = createMesskofferDataTableStore();

    store.getState().updateIgnoredErrorRows(1, true);
    expect(store.getState().ignoredErrorRows[1]).toBe(true);

    store.getState().updateIgnoredErrorRows(1, false);
    expect(store.getState().ignoredErrorRows[1]).toBe(false);
  });

  it("should handle onRequestRowUpdate by replacing row, clearing error, and marking fixed", async () => {
    const store = createMesskofferDataTableStore();
    const initialRows: MesskofferImportData[] = [
      {
        Messstelle: "M1",
        MessdatumUhrzeit: new Date(2026, 0, 1),
      } as unknown as MesskofferImportData,
      {
        Messstelle: "M2",
        MessdatumUhrzeit: new Date(2026, 0, 2),
      } as unknown as MesskofferImportData,
    ];
    const initialErrors = [
      undefined,
      { message: "Some Error" },
    ] as unknown as MesskofferError[];

    store.getState().setRows(initialRows);
    store.getState().setErrors(initialErrors);

    const updatedRow: MesskofferImportData = {
      Messstelle: "M2_fixed",
      MessdatumUhrzeit: new Date(2026, 0, 2),
    } as unknown as MesskofferImportData;

    await store.getState().onRequestRowUpdate(updatedRow, 1);

    expect(store.getState().rows[1]).toEqual(updatedRow);
    expect(store.getState().errors[1]).toBeUndefined();
    expect(store.getState().fixedErrorRows[1]).toBe(true);
  });

  it("should reset all state when reset is called", () => {
    const store = createMesskofferDataTableStore();
    store
      .getState()
      .setRows([{ Messstelle: "M1" } as unknown as MesskofferImportData]);
    store.getState().updateFixedErrorRows(0, true);
    store.getState().updateIgnoredErrorRows(0, true);

    store.getState().reset();

    expect(store.getState().rows).toEqual([]);
    expect(store.getState().errors).toEqual([]);
    expect(store.getState().fixedErrorRows).toEqual([]);
    expect(store.getState().ignoredErrorRows).toEqual([]);
  });

  describe("selectImportRows", () => {
    it("should transform state rows into import rows and importable states", () => {
      const row1 = {
        Messstelle: "M1",
        MessdatumUhrzeit: new Date(2026, 0, 1),
      } as unknown as MesskofferImportData;
      const row2 = {
        Messstelle: "M2",
        MessdatumUhrzeit: new Date(2026, 0, 2),
      } as unknown as MesskofferImportData;
      const row3 = {
        Messstelle: "M3",
        MessdatumUhrzeit: new Date(2026, 0, 3),
      } as unknown as MesskofferImportData;
      const row4 = {
        Messstelle: "M4",
        MessdatumUhrzeit: new Date(2026, 0, 4),
      } as unknown as MesskofferImportData;

      const error = { message: "Error" } as unknown as MesskofferError;

      const store = createMesskofferDataTableStore({
        rows: [row1, row2, row3, row4],
        errors: [undefined as unknown as MesskofferError, error, error, error],
        fixedErrorRows: [false, true, false, false],
        ignoredErrorRows: [null, "IMPORT", "OMIT", null],
      });

      const result = selectImportRows(store.getState());

      expect(result).toHaveLength(4);

      // row1: no error -> IMPORTABLE
      expect(result[0]).toEqual([
        "IMPORTABLE",
        {
          row: row1,
          error: null,
          fixedImport: false,
          importOmitOrNull: null,
        },
      ]);

      // row2: error, importOmitOrNull = "IMPORT" -> IMPORTABLE_REPLACE
      expect(result[1]).toEqual([
        "IMPORTABLE_REPLACE",
        {
          row: row2,
          error: error,
          fixedImport: true,
          importOmitOrNull: "IMPORT",
        },
      ]);

      // row3: error, importOmitOrNull = "OMIT" -> OMITTED
      expect(result[2]).toEqual([
        "OMITTED",
        {
          row: row3,
          error: error,
          fixedImport: false,
          importOmitOrNull: "OMIT",
        },
      ]);

      // row4: error, importOmitOrNull = null -> NOT_IMPORTABLE
      expect(result[3]).toEqual([
        "NOT_IMPORTABLE",
        {
          row: row4,
          error: error,
          fixedImport: false,
          importOmitOrNull: null,
        },
      ]);
    });
  });
});
