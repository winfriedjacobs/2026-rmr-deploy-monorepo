"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEmptyProtokollDMSOriginal = createEmptyProtokollDMSOriginal;
const DEFAULT_GRAD = [45, 135, 225, 315];
function createEmptyProtokollDMSOriginal(Messstelle) {
    return {
        Messstelle,
        MessdatumUhrzeit: null,
        Temperatur: null,
        Leitungsdruck: null,
        Laengsdehnung1: null,
        Laengsdehnung2: null,
        Laengsdehnung3: null,
        Laengsdehnung4: null,
        Umfangsdehnung1: null,
        Umfangsdehnung4: null,
        IsowertLaengsdehnung1: null,
        IsowertLaengsdehnung2: null,
        IsowertLaengsdehnung3: null,
        IsowertLaengsdehnung4: null,
        IsowertUmfangsdehnung1: null,
        IsowertUmfangsdehnung4: null,
        NullwertMessdatum: null,
        // "Mess-Anlass": "",
        KriteriumPressung: null,
        KriteriumZerrung: null,
        Grad1: DEFAULT_GRAD[0],
        Grad2: DEFAULT_GRAD[1],
        Grad3: DEFAULT_GRAD[2],
        Grad4: DEFAULT_GRAD[3],
        NullwertLaengsdehnung1: null,
        NullwertLaengsdehnung2: null,
        NullwertLaengsdehnung3: null,
        NullwertLaengsdehnung4: null,
        NullwertUmfangsdehnung1: null,
        NullwertUmfangsdehnung4: null,
        NullwertBemerkungen: null,
        Berechnet_Alt_MaximaleLaengsdehnung: null,
        Berechnet_Alt_Maximalwert: null,
        Berechnet_Alt_Minimalwert: null,
        Berechnet_Alt_Delta: null,
        Berechnet_Alt_Plausibilität: null,
    };
}
