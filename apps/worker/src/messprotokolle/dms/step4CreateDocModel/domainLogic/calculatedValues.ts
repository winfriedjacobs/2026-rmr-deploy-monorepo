import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import _ from "lodash";

function quadratVon(val: number): number {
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

export function BerechnungDeltaWerteMesswert_NullwertDMS(
  laengsdehnungen: Quadrupel<number | null>,
  nullwertLaengsdehnungen: Quadrupel<number | null>,
) {
  // Berechnung der Deltawerte Messwert-Nullwert

  // Die Original-Funktion in VBA wurde erstellt nach der Vorgabe von Thomas Schlüschen
  // und nach einer Beispiel-Berechnung auf Excel
  // VBA-Version: 2003, Winfried Jacobs
  // Javascript-Version: 2019, Winfried Jacobs
  // Typescript-Version: Januar 2026, Winfried Jacobs

  const kl = 2 / 2.01;

  // testen, ob Daten vollständig
  let doExit = false;
  laengsdehnungen.forEach((val) => {
    if (_.isNil(val)) {
      doExit = true;
    }
  });
  nullwertLaengsdehnungen.forEach((val) => {
    if (_.isNil(val)) {
      doExit = true;
    }
  });
  if (doExit) {
    return {};
  }

  const d_l = _.zip(laengsdehnungen, nullwertLaengsdehnungen).map(
    ([laengsdehnung, nullwertLaengsdehnung]) => {
      return ((laengsdehnung ?? 0) - (nullwertLaengsdehnung ?? 0)) * kl;
    },
  );

  // Berechnung des arithmetischen Mittels der Deltawerte
  const elm = _.sum(d_l) / 4;
  const elmTausendstel = elm / 1000;

  // Berechnung der Deltawerte Biegeanteil
  const b_l = d_l.map((val) => val - elm);

  // Berechnung der verschiedenen Biegeanteile aus nebeneinander liegenden Messpunkten (Wurzelargumente)
  const b_l_daneben = [...b_l.slice(-1), ...b_l.slice(0, 3)];
  const bieg = _.zip(b_l, b_l_daneben).map(
    ([b, b_daneben]) => quadratVon(b ?? 0) + quadratVon(b_daneben ?? 0),
  );

  // Bestimmung des größten Argumentes, davon die Wurzel, davon 1/1000
  const maxBieg = Math.sqrt(_.max(bieg) ?? 0) / 1000;

  const plausibilität = PlausibilitaetNeu(
    laengsdehnungen,
    nullwertLaengsdehnungen,
  );

  return {
    elm: _.round(elmTausendstel, 3),
    deltaBieg: _.round(maxBieg, 3),
    max: _.round((elmTausendstel ?? 0) + (maxBieg ?? 0), 3),
    min: _.round((elmTausendstel ?? 0) - (maxBieg ?? 0), 3),
    plausibilität: _.round(plausibilität, 1),
  };
}
