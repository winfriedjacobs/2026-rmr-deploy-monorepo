"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.protokollMessungenKeys = exports.protokollMessstellenKeys = exports.nullwertMessstellenKeys = void 0;
exports.nullwertMessstellenKeys = {
    typ: (typ) => ["nullwertMessstellen", typ], // Alle Messstellen für diesen Typ
    typ_region: (typ, region) => [
        "nullwertMessstellen",
        typ,
        "region",
        region,
    ],
    typ_range: (messstellenRange) => [
        "nullwertMessstellen",
        messstellenRange.typ,
        "range",
        messstellenRange.von,
        messstellenRange.bis,
    ],
    // Beispiele:
    // lists: () => [...userKeys.all, 'list'],
    // detail: (id) => [...userKeys.all, 'detail', id],
    // search: (query) => [...userKeys.all, 'search', { query }],
};
exports.protokollMessstellenKeys = {
    typ: (typ) => ["protokollMessstellen", typ], // Alle Messstellen für diesen Typ
    typ_region: (typ, region) => [
        "protokollMessstellen",
        typ,
        "region",
        region,
    ],
    typ_range: (messstellenRange) => [
        "protokollMessstellen",
        messstellenRange.typ,
        "range",
        messstellenRange.von,
        messstellenRange.bis,
    ],
};
exports.protokollMessungenKeys = {
    typ: (typ) => ["protokollMessungen", typ],
    typ_messstelle: (typ, messstelle) => [
        "protokollMessungen",
        typ,
        "messstelle",
        messstelle,
    ],
};
