"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.firstAndLast = firstAndLast;
function firstAndLast(list) {
    if (list.length < 2) {
        throw new Error("List must have at least two elements");
    }
    const [first, last] = [list[0], list.at(-1)];
    return [first, last];
}
