export function firstAndLast<T>(list: T[]) {
  if (list.length < 2) {
    throw new Error("List must have at least two elements");
  }
  const [first, last] = [list[0], list.at(-1)];
  return [first, last];
}
