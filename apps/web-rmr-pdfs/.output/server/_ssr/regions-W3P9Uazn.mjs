//#region node_modules/.nitro/vite/services/ssr/assets/regions-W3P9Uazn.js
var LIST_OF_REGIONS = [
	"Nord",
	"West",
	"Homberg",
	"Süd"
];
var REGIONS_WITH_BORDERS = {
	Nord: [0, 1800],
	West: [1801, 5559],
	Homberg: [5560, 9999],   // was orginally: [5560, 6999]
	Süd: [
		2163,
		2167,
		2172
	]
};
var REGIONS_WITH_BORDERS_DISTANZ = {
	Nord: makeDistanzBorders(REGIONS_WITH_BORDERS.Nord),
	West: makeDistanzBorders(REGIONS_WITH_BORDERS.West),
	Homberg: makeDistanzBorders(REGIONS_WITH_BORDERS.Homberg),
	Süd: ["2163VB2167", "2167HB2172"]
};
function makeDistanzBorders(pairOfNumbers) {
	return [pairOfNumbers[0].toString().padStart(4, "0"), pairOfNumbers[1].toString()];
}
//#endregion
export { REGIONS_WITH_BORDERS as n, REGIONS_WITH_BORDERS_DISTANZ as r, LIST_OF_REGIONS as t };
