"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessungSchema = void 0;
const zod_1 = require("zod");
// Das Laufzeit-Schema (für die Validierung)
exports.MessungSchema = zod_1.z.object({
    messStelle: zod_1.z.number().int().positive(),
    messDatum: zod_1.z.date(),
});
