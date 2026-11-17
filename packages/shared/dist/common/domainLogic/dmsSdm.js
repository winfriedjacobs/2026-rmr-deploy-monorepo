"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.areMessungPairsEqual = areMessungPairsEqual;
exports.containsMessungPair = containsMessungPair;
function areMessungPairsEqual(a, b) {
    if (a === b)
        return true; // they are identical which means they are also equal
    if (!a || !b)
        return a === b; // handle null/undefined
    if (a[0] !== b[0])
        return false;
    const time1 = a[1]?.getTime();
    const time2 = b[1]?.getTime();
    return time1 === time2; // handles invalid dates too
}
function containsMessungPair(arr, target) {
    return arr.some((pair) => areMessungPairsEqual(pair, target));
}
