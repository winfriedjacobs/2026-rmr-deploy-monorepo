"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.REGIONS_WITH_BORDERS_DISTANZ = exports.REGIONS_WITH_BORDERS = exports.LIST_OF_REGIONS = void 0;
exports.LIST_OF_REGIONS = ["Nord", "West", "Homberg", "Süd"];
exports.REGIONS_WITH_BORDERS = {
    Nord: [0, 1800], // [lower, upper]
    West: [1801, 5559], // [lower, upper]
    Homberg: [5560, 6999], // [lower, upper]
    Süd: [2163, 2167, 2172], // 3 Messstellen that belong to the Süd region, although they look like they belong to the West region
    // Süd: [2400, 2409, 2410], // DEMO
};
exports.REGIONS_WITH_BORDERS_DISTANZ = {
    Nord: makeDistanzBorders(exports.REGIONS_WITH_BORDERS.Nord), // [lower, upper]
    West: makeDistanzBorders(exports.REGIONS_WITH_BORDERS.West), // [lower, upper]
    Homberg: makeDistanzBorders(exports.REGIONS_WITH_BORDERS.Homberg), // [lower, upper]
    Süd: ["2163VB2167", "2167HB2172"], // 2 Messstellen that belong to the Süd region, although they look like they belong to the West region
    // Süd: ["2737VB2741", "2741VB2753"], // DEMO
};
function makeDistanzBorders(pairOfNumbers) {
    return [
        pairOfNumbers[0].toString().padStart(4, "0"),
        pairOfNumbers[1].toString(),
    ];
}
