import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { checkForMessstelleUndDatumVorhanden } from "~/messkoffer/importAndStore/checkForMessstelleUndDatumVorhanden";
import { checkForOhneNullmessung } from "~/messkoffer/importAndStore/checkForOhneNullmessung";
import type { ImportOmitOrNull } from "~/messkoffer/typesAndSchemas/ImportOmitOrNull";
import type { MesskofferError } from "~/messkoffer/typesAndSchemas/messkofferErrors";
import type { MesskofferImportData } from "~/messkoffer/typesAndSchemas/messkofferImportData";

export interface MesskofferDataTableState {
  rows: MesskofferImportData[];
  errors: MesskofferError[];
  fixedErrorRows: boolean[];
  ignoredErrorRows: ImportOmitOrNull[];
}

export interface MesskofferDataTableActions {
  setRows: (rows: MesskofferImportData[]) => void;
  setErrors: (errors: MesskofferError[]) => void;
  setFixedErrorRows: (fixedErrorRows: boolean[]) => void;
  setIgnoredErrorRows: (ignoredErrorRows: ImportOmitOrNull[]) => void;
  updateFixedErrorRows: (rowIndex: number, isFixed: boolean) => void;
  updateIgnoredErrorRows: (
    rowIndex: number,
    toBeIgnored: ImportOmitOrNull,
  ) => void;
  onRequestRowUpdate: (
    validatedRow: MesskofferImportData,
    rowIndex: number,
  ) => Promise<void>;
  reset: () => void;
}

export type MesskofferDataTableStore = MesskofferDataTableState &
  MesskofferDataTableActions;

export const createMesskofferDataTableStore = (
  initialState?: Partial<MesskofferDataTableState>,
) =>
  create<MesskofferDataTableStore>()(
    subscribeWithSelector((set, get) => ({
      rows: initialState?.rows ?? [],
      errors: initialState?.errors ?? [],
      fixedErrorRows: initialState?.fixedErrorRows ?? [],
      ignoredErrorRows: initialState?.ignoredErrorRows ?? [],

      setRows: (rows) => set({ rows }),
      setErrors: (errors) => set({ errors }),
      setFixedErrorRows: (fixedErrorRows) => set({ fixedErrorRows }),
      setIgnoredErrorRows: (ignoredErrorRows) => set({ ignoredErrorRows }),

      updateFixedErrorRows: (rowIndex, isFixed) =>
        set((state) => {
          const newFixedErrorRows = [...state.fixedErrorRows];
          newFixedErrorRows[rowIndex] = isFixed;
          return { fixedErrorRows: newFixedErrorRows };
        }),

      updateIgnoredErrorRows: (rowIndex, toBeIgnored) =>
        set((state) => {
          const newIgnoredErrorRows = [...state.ignoredErrorRows];
          newIgnoredErrorRows[rowIndex] = toBeIgnored;
          return { ignoredErrorRows: newIgnoredErrorRows };
        }),

      onRequestRowUpdate: async (
        validatedRow: MesskofferImportData,
        rowIndex: number,
      ) => {
        let newRows = [...get().rows];
        newRows[rowIndex] = validatedRow;

        let newErrors: (MesskofferError | null | undefined)[] = [
          ...get().errors,
        ];
        delete newErrors[rowIndex];

        // check for "OhneNullmessung" errors
        [newRows, newErrors] = await checkForOhneNullmessung(
          newRows,
          newErrors,
        );
        [newRows, newErrors] = await checkForMessstelleUndDatumVorhanden(
          newRows,
          newErrors,
        );

        const newFixedErrorRows = [...get().fixedErrorRows];
        newFixedErrorRows[rowIndex] = true;

        set({
          rows: newRows,
          errors: newErrors,
          fixedErrorRows: newFixedErrorRows,
        });
      },

      reset: () =>
        set({
          rows: [],
          errors: [],
          fixedErrorRows: [],
          ignoredErrorRows: [],
        }),
    })),
  );

export const useMesskofferDataTableStore = createMesskofferDataTableStore();

// --- debug  with observer ----

// Debug observer - logs all state changes

// if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
//     useMesskofferDataTableStore.subscribe(selectImportRows, (objs) => {
//       console.log("[MesskofferDataTableStore] objs:", objs);
//   });
// }
