"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BasicDbService = void 0;
const asynciterable_1 = require("ix/asynciterable");
class BasicDbService {
    async fetchNullwerteMesssungenForRange(messstellenRangeWithRegion, reducedColumns = true) {
        const stream = this.fetchNullwerteMessungenForRangeAsStream(messstellenRangeWithRegion, reducedColumns);
        return await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
    }
    async fetchProtokollMessungenForRange(messstellenRangeWithRegionAndFromDate, reducedColumns) {
        const stream = this.fetchProtokollMessungenForRangeAsStream(messstellenRangeWithRegionAndFromDate, reducedColumns);
        return await (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
    }
    async fetchNullwerteDistanzForRange(distanzstellenRangeWithRegion) {
        const stream = this.fetchNullwerteDistanzForRangeAsStream(distanzstellenRangeWithRegion);
        return (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
    }
    async fetchMesswerteDistanzForRange(distanzstellenRangeWithRegionAndFromDate) {
        const stream = this.fetchMesswerteDistanzForRangeAsStream(distanzstellenRangeWithRegionAndFromDate);
        return (0, asynciterable_1.toArray)((0, asynciterable_1.from)(stream));
    }
}
exports.BasicDbService = BasicDbService;
