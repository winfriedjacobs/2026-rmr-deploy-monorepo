export function logAsJson<T>(v: T): void {
  console.log(JSON.stringify(v, null, 2));
}
