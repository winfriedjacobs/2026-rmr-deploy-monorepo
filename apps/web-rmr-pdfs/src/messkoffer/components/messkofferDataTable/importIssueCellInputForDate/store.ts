import { useState } from "react";
import { create } from "zustand";

export interface ImportIssueCellDateStore {
  date: Date | undefined;
  hours: string;
  minutes: string;
  seconds: string;
  setDate: (date: Date | null | undefined) => void;
  setHours: (hours: string) => void;
  setMinutes: (minutes: string) => void;
  setSeconds: (seconds: string) => void;
  resultingDate: Date | undefined;
}

export function calculateResultingDate(
  date: Date | undefined,
  hours: string,
  minutes: string,
  seconds: string,
): Date | undefined {
  if (!date || Number.isNaN(date.getTime())) {
    return undefined;
  }
  const resultingDate = new Date(date);
  resultingDate.setHours(Number.parseInt(hours, 10) || 0);
  resultingDate.setMinutes(Number.parseInt(minutes, 10) || 0);
  resultingDate.setSeconds(Number.parseInt(seconds, 10) || 0);
  return resultingDate;
}

export const createImportIssueCellDateStore = () =>
  create<ImportIssueCellDateStore>((set) => ({
    date: undefined,
    hours: "00",
    minutes: "00",
    seconds: "00",
    resultingDate: undefined,
    setDate: (date) =>
      set((state) => ({
        date,
        resultingDate: calculateResultingDate(
          date,
          state.hours,
          state.minutes,
          state.seconds,
        ),
      })),
    setHours: (hours) =>
      set((state) => ({
        hours,
        resultingDate: calculateResultingDate(
          state.date,
          hours,
          state.minutes,
          state.seconds,
        ),
      })),
    setMinutes: (minutes) =>
      set((state) => ({
        minutes,
        resultingDate: calculateResultingDate(
          state.date,
          state.hours,
          minutes,
          state.seconds,
        ),
      })),
    setSeconds: (seconds) =>
      set((state) => ({
        seconds,
        resultingDate: calculateResultingDate(
          state.date,
          state.hours,
          state.minutes,
          seconds,
        ),
      })),
  }));

export type ImportIssueCellDateStoreType = ReturnType<
  typeof createImportIssueCellDateStore
>;

const defaultSelector = (state: ImportIssueCellDateStore) => state;

export function useImportIssueCellDateStore(): ImportIssueCellDateStore;

export function useImportIssueCellDateStore<T>(
  selector: (state: ImportIssueCellDateStore) => T,
): T;

export function useImportIssueCellDateStore<T>(
  selector?: (state: ImportIssueCellDateStore) => T,
) {
  const [useStore] = useState(() => createImportIssueCellDateStore());
  return useStore(
    selector ?? (defaultSelector as (state: ImportIssueCellDateStore) => T),
  );
}
