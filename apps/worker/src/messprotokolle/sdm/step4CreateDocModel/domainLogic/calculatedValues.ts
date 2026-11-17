import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes.ts";

import type { B2_B3_basic } from "@packages/shared/db/interfaces/protokollSDM.ts";
import _ from "lodash";

function _quadratVon(val: number): number {
  // taken from the original VBA code, left unchanged
  return val * val;
}

const PlausibilitaetNeu = (
  messwerte: Quadrupel<number | null>,
  nullwerte: Quadrupel<number | null>,
) => {
  // const plausiAlt = _.zip(laengsdehnungen, nullwertLaengsdehnungen).map(
  //   ([laengsdehnung, nullwertLaengsdehnung]) => laengsdehnung - nullwertLaengsdehnung
  // );

  const deltas = _.zip(messwerte, nullwerte).map(
    ([messw, nullw]) => (nullw ?? 0) - (messw ?? 0),
  );
  const arithmetischesMittel = _.sum(deltas) / 4;

  const [deltaA, deltaB, deltaC, deltaD] = deltas;
  const linkeSeiteDerGleichung = Math.abs(
    arithmetischesMittel - deltaA + arithmetischesMittel - deltaC,
  );
  const rechteSeiteDerGleichung = Math.abs(
    arithmetischesMittel - deltaB + arithmetischesMittel - deltaD,
  );

  return Math.abs(linkeSeiteDerGleichung - rechteSeiteDerGleichung);
};

export function BerechnungDeltaWerteMesswert_NullwertSDM(
  B2: B2_B3_basic<number | null>,
  nullwerteB2: B2_B3_basic<number | null>,
) {
  // Berechnung der Deltawerte Messwert-Nullwert

  // Die Original-Funktion in VBA wurde erstellt nach der Vorgabe von Thomas Schlüschen
  // und nach einer Beispiel-Berechnung auf Excel
  // VBA-Version: 27.03.2003, Winfried Jacobs
  // Javascript-Version: 12.08.2019, Winfried Jacobs
  // Typescript-Version: 26.01.2026, Winfried Jacobs

  // testen, ob Daten vollständig
  let doExit = false;
  Object.values(B2).forEach((val) => {
    if (_.isNil(val)) {
      doExit = true;
    }
  });
  Object.values(nullwerteB2).forEach((val) => {
    if (_.isNil(val)) {
      doExit = true;
    }
  });
  if (doExit) {
    return {};
  }

  const deltaM1 = _.zip(Object.values(B2), Object.values(nullwerteB2)).map(
    ([wert, nullwert]) => wert - nullwert,
  );

  const mittelwert = _.sum(deltaM1) / deltaM1.length;

  const biegeAnteil = deltaM1.map((val) => val - mittelwert);
  const biegeAnteilAbs = biegeAnteil.map((val) => Math.abs(val));

  const PaarweiseHoechsteAktuelleWerte_0_2 = _.max([
    biegeAnteilAbs[0],
    biegeAnteilAbs[2],
  ]);
  const PaarweiseHoechsteAktuelleWerte_1_3 = _.max([
    biegeAnteilAbs[1],
    biegeAnteilAbs[3],
  ]);

  const summeDerQuadrate =
    PaarweiseHoechsteAktuelleWerte_0_2 * PaarweiseHoechsteAktuelleWerte_0_2 +
    PaarweiseHoechsteAktuelleWerte_1_3 * PaarweiseHoechsteAktuelleWerte_1_3;

  const wurzelAusSummeDerQuadrate = Math.sqrt(summeDerQuadrate);

  const mittlereAenderung = mittelwert / 20;
  const BiegeAnteilErgebnis = wurzelAusSummeDerQuadrate / 20;

  return {
    deltaBieg: _.round(BiegeAnteilErgebnis, 3), // auch genannt: "BerechnetDelta"
    elm: _.round(mittlereAenderung, 3), // auch genannt: "BerechnetMaximaleLaengsdehnung"
    max: _.round(mittlereAenderung + BiegeAnteilErgebnis, 3),
    min: _.round(mittlereAenderung - BiegeAnteilErgebnis, 3),
    plausibilität: PlausibilitaetNeu(
      Object.values(B2) as Quadrupel<number | null>,
      Object.values(nullwerteB2) as Quadrupel<number | null>,
    ),
  };
}
