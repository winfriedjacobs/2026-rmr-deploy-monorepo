"use strict";
// vgl. messstellenSuedBindNames
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeBindNamesForArrayOfNumbers = makeBindNamesForArrayOfNumbers;
function makeBindNamesForArrayOfNumbers(arrayOfNumbers) {
    return arrayOfNumbers.map((_, index) => `:${index}`).join(", ");
}
