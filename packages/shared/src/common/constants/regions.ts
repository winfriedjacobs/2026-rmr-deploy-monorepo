export const LIST_OF_REGIONS = ["Nord", "West", "Homberg", "Süd"] as const;
export type Region = (typeof LIST_OF_REGIONS)[number];

export const REGIONS_WITH_BORDERS: Record<Region, number[]> = {
  Nord: [0, 1800], // [lower, upper]
  West: [1801, 5559], // [lower, upper]
  Homberg: [5560, 9999], // [lower, upper], was [5560, 6999]
  Süd: [2163, 2167, 2172], // 3 Messstellen that belong to the Süd region, although they look like they belong to the West region
  // Süd: [2400, 2409, 2410], // DEMO
} as const;

export const REGIONS_WITH_BORDERS_DISTANZ: Record<Region, string[]> = {
  Nord: makeDistanzBorders(REGIONS_WITH_BORDERS.Nord), // [lower, upper]
  West: makeDistanzBorders(REGIONS_WITH_BORDERS.West), // [lower, upper]
  Homberg: makeDistanzBorders(REGIONS_WITH_BORDERS.Homberg), // [lower, upper]
  Süd: ["2163VB2167", "2167HB2172"], // 2 Messstellen that belong to the Süd region, although they look like they belong to the West region
  // Süd: ["2737VB2741", "2741VB2753"], // DEMO
} as const;

function makeDistanzBorders(pairOfNumbers: number[]): [string, string] {
  return [
    pairOfNumbers[0].toString().padStart(4, "0"),
    pairOfNumbers[1].toString(),
  ];
}
