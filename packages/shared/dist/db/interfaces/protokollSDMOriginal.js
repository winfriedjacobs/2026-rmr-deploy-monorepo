"use strict";
// --- originally extracted from SQLite
// noinspection SpellCheckingInspection
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEmptyProtokollSDMOriginal = createEmptyProtokollSDMOriginal;
function createEmptyProtokollSDMOriginal(Messstelle) {
    return {
        Messstelle,
        MessdatumUhrzeit: null,
        Temperatur: null,
        B3_A: null,
        B3_B: null,
        B3_C: null,
        B3_D: null,
        B2_A: null,
        B2_B: null,
        B2_C: null,
        B2_D: null,
        NullwertMessdatum: null,
        "Mess-Anlass": null,
        KriteriumPressung: null,
        KriteriumZerrung: null,
        Temperaturvergleichsstab: null,
        PositionAMessmarke: null,
        NullwertB3_A: null,
        NullwertB3_B: null,
        NullwertB3_C: null,
        NullwertB3_D: null,
        NullwertB2_A: null,
        NullwertB2_B: null,
        NullwertB2_C: null,
        NullwertB2_D: null,
        NullwertBemerkungen: null,
        Berechnet_Alt_MaximaleLaengsdehnung: null,
        Berechnet_Alt_Maximalwert: null,
        Berechnet_Alt_Minimalwert: null,
        Berechnet_Alt_Delta: null,
        Berechnet_Alt_Plausibilität: null,
    };
}
