import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  subscribeWithSelector,
} from "zustand/middleware";

import type { SelectionState } from "~/listen-common/interfaces/selectionState";

export const useListenMesswerteStore = create<
  SelectionState<number> | SelectionState<string>
>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        messtyp: null,
        region: null,
        von: null,
        bis: null,
        fromDate: new Date(),
        withWeginformation: true,

        setMesstyp: (messtyp) => {
          set({
            messtyp,
            von: null,
            bis: null,
          });
          return messtyp;
        },
        setRegion: (region) => {
          set({
            region,
            von: null,
            bis: null,
          });
          return region;
        },
        setVon: (value: number | null) => {
          if (isBiggerThan(value, get().bis ?? null)) {
            set({
              bis: null,
            });
          }
          set({
            von: value,
          });
          return value;
        },
        setBis: (value: number | null) => {
          if (isSmallerThan(value, get().von ?? null)) {
            set({
              von: null,
            });
          }
          set({
            bis: value,
          });
          return value;
        },
        setFromDate: (fromDate: Date | null) => {
          set({
            fromDate,
          });
          return fromDate;
        },
        setMitWeginformation: (checked: boolean) => {
          set({
            withWeginformation: checked,
          });
          return checked;
        },
        resetAuswahl: () => {
          set({
            von: null,
            bis: null,
            fromDate: null,
          });
        },
        reset: () =>
          set({
            messtyp: null,
            region: null,
            von: null,
            bis: null,
            fromDate: null,
          }),
      }),
      {
        name: "select-dms-sdm-listen-nullwerte",
        storage: createJSONStorage(() => sessionStorage),
        onRehydrateStorage: () => (state) => {
          if (state?.fromDate) {
            state.fromDate = new Date(state.fromDate);
          }
        },
      },
    ),
  ),
);

// --- local functions

function isBiggerThan(
  a: number | string | null,
  b: number | string | null,
): boolean {
  if (a === null || b === null) return false;
  return a > b;
}

function isSmallerThan(
  a: number | string | null,
  b: number | string | null,
): boolean {
  if (a === null || b === null) return false;
  return a < b;
}
