import { createKeyForMessprotokoll } from "@packages/shared/common/paths/pdfPaths";
import type { MessungPair } from "@packages/shared/common/schemas/dmsSdm";

export type StateOfPdfCreation =
  | "SCHEDULED"
  | "PROCESSING_STARTED"
  | "PROCESSING_FAILED";

export type DictPdfOrders = Record<string, StateOfPdfCreation>;

export type DictMessungen = Record<string, MessungPair>;

interface HandleMessungProps {
  currentDictMessungen: Record<string, MessungPair>;
  currentDictPdfOrders: Record<string, string>;
  messung: MessungPair;
}

export const toggleMessung = ({
  currentDictMessungen,
  currentDictPdfOrders,
  messung,
}: HandleMessungProps) => {
  const keyMessung = createKeyFromMessungPair(messung);
  const newDictMessungen = { ...currentDictMessungen };
  const newDictPdfOrders = { ...currentDictPdfOrders };
  if (keyMessung in newDictMessungen) {
    delete newDictMessungen[keyMessung];
    delete newDictPdfOrders[keyMessung];
  } else {
    newDictMessungen[keyMessung] = messung;
    newDictPdfOrders[keyMessung] = "SCHEDULED";
  }

  return {
    dictMessungen: newDictMessungen,
    groupedMessungen: groupMessungen(newDictMessungen),
    latestMessungSelected: messung,
    dictPdfOrders: newDictPdfOrders,
  };
};

export const unselectMessung = ({
  currentDictMessungen,
  currentDictPdfOrders,
  messung,
}: HandleMessungProps) => {
  const keyMessung = createKeyFromMessungPair(messung);
  const newDictMessungen = { ...currentDictMessungen };
  const newDictPdfOrders = { ...currentDictPdfOrders };
  if (keyMessung in newDictMessungen) {
    delete newDictMessungen[keyMessung];
    delete newDictPdfOrders[keyMessung];
  }
  return {
    dictMessungen: newDictMessungen,
    groupedMessungen: groupMessungen(newDictMessungen),
    latestMessungSelected: messung,
    dictPdfOrders: newDictPdfOrders,
  };
};

export function groupMessungen(
  dictMessungen: DictMessungen,
): [number, DictMessungen][] {
  const map = new Map<number, DictMessungen>();

  for (const [key, messung] of Object.entries(dictMessungen)) {
    const [number, _date] = messung;
    if (map.has(number)) {
      const newDictMessungen: DictMessungen = {
        ...(map.get(number) ?? {}),
        [key]: messung,
      };
      map.set(number, newDictMessungen);
    } else {
      map.set(number, {
        [key]: messung,
      });
    }
  }

  const unsortedArray = Array.from(map.entries());
  // sort the pairs by their first element:
  return unsortedArray.sort((a, b) => a[0] - b[0]);
}

export function createKeyFromMessungPair(messungPair: MessungPair): string {
  // TODO: messtyp is missing!
  const dmsOrSdm = "DMS";
  return createKeyForMessprotokoll(dmsOrSdm, messungPair);
}
