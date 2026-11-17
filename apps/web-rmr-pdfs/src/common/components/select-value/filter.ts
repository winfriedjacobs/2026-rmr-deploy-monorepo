export function stringFilter(value: string, search: string) {
  return value.toLowerCase().includes(search.toLowerCase()) ? 1 : 0;
}

export function stringFilterForNumbers(value: number, search: string) {
  return `${value}`.includes(search) ? 1 : 0;
}
