import type {
  DmsOrSdm,
  DmsOrSdmOrDistanz,
} from "@packages/shared/common/constants/dmsOrSdm";
import type { Region } from "@packages/shared/common/constants/regions";
import type { MessungPair } from "@packages/shared/common/schemas/dmsSdm";

import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  subscribeWithSelector,
} from "zustand/middleware";
import {
  type DictMessungen,
  type DictPdfOrders,
  groupMessungen,
  type StateOfPdfCreation,
  toggleMessung,
  unselectMessung,
} from "../store/handleMessungProps";
import { observeStore } from "../store/observer";

export interface SelectionState {
  messtyp: DmsOrSdm | null;
  region: Region | null;

  numbers: number[];
  dictMessungen: DictMessungen;
  groupedMessungen: [number, DictMessungen][];
  latestMessungSelected: MessungPair | null;
  dictPdfOrders: DictPdfOrders;

  // Actions
  setMesstyp: (typ: DmsOrSdmOrDistanz | null) => DmsOrSdmOrDistanz | null;
  setRegion: (region: Region | null) => Region | null;
  setNumber: (num: number | null) => number[];
  toggleMessung: (date: MessungPair | null) => MessungPair | null;
  unselectMessung: (date: MessungPair | null) => MessungPair | null;
  resetMessungen: () => void;
  reset: () => void;
  pdfCreationStarted: (key: string) => void;
  pdfCreationSucceeded: (key: string) => void;
  pdfCreationFailed: (key: string) => void;
}

export const useDmsSdmMessprotokolleStore = create<SelectionState>()(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        messtyp: null,
        region: null,
        numbers: [],
        dictMessungen: {},
        groupedMessungen: [],
        latestMessungSelected: null, // will only be updated when a messung is selected (not when unselected/resetting), because it is only used to trigger PDF creating
        dictPdfOrders: {},

        setMesstyp: (messtyp) => {
          set({
            messtyp,
            numbers: [],
            dictMessungen: {},
            groupedMessungen: groupMessungen({}),
            dictPdfOrders: {},
          });
          return messtyp;
        },
        setRegion: (region) => {
          set({ region, numbers: [] });
          return region;
        },
        setNumber: (number) => {
          const newNumbers = number != null ? [number] : [];
          set({ numbers: newNumbers });
          return newNumbers;
        },
        toggleMessung: (messung) => {
          if (!messung) return messung;
          set(
            toggleMessung({
              currentDictMessungen: get().dictMessungen,
              currentDictPdfOrders: get().dictPdfOrders,
              messung,
            }),
          );
          return messung;
        },
        unselectMessung: (messung) => {
          if (!messung) return messung;
          set(
            unselectMessung({
              currentDictMessungen: get().dictMessungen,
              currentDictPdfOrders: get().dictPdfOrders,
              messung,
            }),
          );
          return messung;
        },
        resetMessungen: () => {
          set({
            dictMessungen: {},
            groupedMessungen: groupMessungen({}),
            dictPdfOrders: {},
          });
        },
        reset: () =>
          set({
            messtyp: null,
            region: null,
            numbers: [],
            dictMessungen: {},
            groupedMessungen: groupMessungen({}),
            dictPdfOrders: {},
          }),
        pdfCreationStarted: (key: string) => {
          const newStatus: StateOfPdfCreation = "PROCESSING_STARTED";
          set((state) => ({
            ...state,
            dictPdfOrders: {
              ...state.dictPdfOrders,
              [key]: newStatus,
            },
          }));
        },
        pdfCreationSucceeded: (key: string) => {
          set((state) => {
            const newDictPdfOrders = {
              ...state.dictPdfOrders,
            };
            delete newDictPdfOrders[key];

            return {
              ...state,
              dictPdfOrders: newDictPdfOrders,
            };
          });
        },
        pdfCreationFailed: (key: string) => {
          const newStatus: StateOfPdfCreation = "PROCESSING_FAILED";
          set((state) => ({
            ...state,
            dictPdfOrders: {
              ...state.dictPdfOrders,
              [key]: newStatus,
            },
          }));
        },
      }),
      {
        name: "select-messprotokolle",
        storage: createJSONStorage(() => sessionStorage),
        onRehydrateStorage: () => (state) => {
          if (typeof state?.dictMessungen === "undefined") return;
          // when we hydrate, we get a value pair with the second value being an ISO string,
          // which we convert to a date object:
          const dictMessungen = Object.entries(
            state.dictMessungen,
          ).reduce<DictMessungen>((acc, [key, messung]) => {
            const [messstelle, dateString] = messung;
            acc[key] = [messstelle, new Date(dateString)] as MessungPair;
            return acc;
          }, {});
          state.dictMessungen = dictMessungen;
          state.groupedMessungen = groupMessungen(dictMessungen);
        },
      },
    ),
  ),
);

observeStore(useDmsSdmMessprotokolleStore);
