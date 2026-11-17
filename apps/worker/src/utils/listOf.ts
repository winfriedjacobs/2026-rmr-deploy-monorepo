export function listOf<T>(elem: T, count: number) {
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(elem);
  }
  return result;
}
