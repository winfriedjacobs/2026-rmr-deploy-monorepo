"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.maxMessstellenNummerFuerWest = exports.maxMessstellenNummerFuerNord = void 0;
exports.getNordWestHomberg = getNordWestHomberg;
exports.maxMessstellenNummerFuerNord = 1800;
// Willkürlich gewählt -- nämlich eine "Grenz-"Zahl
// zwischen 1681 (akt. Max Nord) und 2013 (akt. Min West)
exports.maxMessstellenNummerFuerWest = 5559;
function getNordWestHomberg(idMessstelle) {
    const idAsNumber = typeof idMessstelle === "number"
        ? idMessstelle
        : Number.parseInt(idMessstelle, 10);
    if (Number.isNaN(idAsNumber)) {
        return " ";
    }
    if (idAsNumber <= exports.maxMessstellenNummerFuerNord) {
        return "Nord";
    }
    if (idAsNumber <= exports.maxMessstellenNummerFuerWest) {
        return "West";
    }
    return "Homberg";
}
