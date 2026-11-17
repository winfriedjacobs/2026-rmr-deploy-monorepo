import { c as from, o as toArray } from "../_libs/ix.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/basicDbService-BYLZFWlJ.js
function firstAndLast(list) {
	if (list.length < 2) throw new Error("List must have at least two elements");
	const [first, last] = [list[0], list.at(-1)];
	return [first, last];
}
var BasicDbService = class {
	async fetchNullwerteMesssungenForRange(messstellenRangeWithRegion, reducedColumns = true) {
		const stream = this.fetchNullwerteMessungenForRangeAsStream(messstellenRangeWithRegion, reducedColumns);
		return await toArray(from(stream));
	}
	async fetchProtokollMessungenForRange(messstellenRangeWithRegionAndFromDate, reducedColumns) {
		const stream = this.fetchProtokollMessungenForRangeAsStream(messstellenRangeWithRegionAndFromDate, reducedColumns);
		return await toArray(from(stream));
	}
	async fetchNullwerteDistanzForRange(distanzstellenRangeWithRegion) {
		const stream = this.fetchNullwerteDistanzForRangeAsStream(distanzstellenRangeWithRegion);
		return toArray(from(stream));
	}
	async fetchMesswerteDistanzForRange(distanzstellenRangeWithRegionAndFromDate) {
		const stream = this.fetchMesswerteDistanzForRangeAsStream(distanzstellenRangeWithRegionAndFromDate);
		return toArray(from(stream));
	}
};
//#endregion
export { firstAndLast as n, BasicDbService as t };
