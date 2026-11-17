import type { MessungPair } from "../schemas/dmsSdm";

export function areMessungPairsEqual(a: MessungPair, b: MessungPair): boolean {
  if (a === b) return true; // they are identical which means they are also equal

  if (!a || !b) return a === b; // handle null/undefined
  if (a[0] !== b[0]) return false;

  const time1 = a[1]?.getTime();
  const time2 = b[1]?.getTime();

  return time1 === time2; // handles invalid dates too
}

export function containsMessungPair(
  arr: MessungPair[],
  target: MessungPair,
): boolean {
  return arr.some((pair) => areMessungPairsEqual(pair, target));
}
