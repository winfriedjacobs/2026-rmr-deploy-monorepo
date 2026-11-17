import type { Quadrupel } from "@packages/shared/db/interfaces/basicTypes";
import {
  BerechnungDeltaWerteMesswert_NullwertDMS,
  BerechnungDeltaWerteMesswert_NullwertSDM,
} from "./calculatedValues";

function _testBerechnung_DMS_1() {
  // derived from VBA/Access "Sub TestBerechnung2()" in Module' WerteBerechnen'"
  const laengsdehnungen: Quadrupel<number> = [51, -138, -203, -9];
  const nullwertLaengsdehnungen: Quadrupel<number> = [648, 35, 142, 732];

  const result = BerechnungDeltaWerteMesswert_NullwertDMS(
    laengsdehnungen,
    nullwertLaengsdehnungen,
  );
  console.log("result", result);

  // should result in: {
  //   elm: -0.462,
  //   deltaBieg: 0.318,
  //   max: -0.143,
  //   min: -0.78,
  //   plausibilität: 0
  // }

  // OK/Tested
}

const testBerechnung_DMS_SDM_2 = () => {
  // derived from VBA/Access "Sub TestBerechnung()"" in Module' WerteBerechnen'"
  const inpDMS = {
    werte: [504, -167, 183, -18],
    nullwerte: [419, -212, 133, -73],
  };

  const inpSDM = {
    werte: [609.1, 574.6, 579.3, 592],
    nullwerte: [601.8, 567.6, 571.9, 584.6],
  } as {
    werte: Quadrupel<number>;
    nullwerte: Quadrupel<number>;
  };

  const outp1 = BerechnungDeltaWerteMesswert_NullwertDMS(
    inpDMS.werte,
    inpDMS.nullwerte,
  );
  const outp2 = BerechnungDeltaWerteMesswert_NullwertSDM(
    inpSDM.werte,
    inpSDM.nullwerte,
  );

  console.log("outp1", outp1);
  // expected result for outp1:
  // {
  //    deltaBieg: 0.029,
  //    elm: 0.058,
  //    max: 0.088,
  //    min: 0.029,
  //    plausibilität: 0
  // }

  console.log("outp2", outp2);
  // expected result for outp2:
  // {
  //    deltaBieg: 0.015,
  //    elm: 0.364,
  //    max: 0.379,
  //    min: 0.349,
  //    plausibilität: 0
  // }
};

const testBerechnung_SDM_1 = () => {
  // derived from VBA/Access "Sub test()" in Module' WerteBerechnen'"

  const inp = [
    {
      B2: [614, 561.8, 587.2, 614.7],
      nullwerteB2: [607, 557, 583, 608],
    },
    {
      B2: [596, 625, 616, 590],
      nullwerteB2: [592, 632, 621, 586],
    },
    {
      B2: [595, 624, 617, 593],
      nullwerteB2: [592, 632, 621, 586],
    },
  ];

  const outp = inp.map(({ B2, nullwerteB2 }) =>
    BerechnungDeltaWerteMesswert_NullwertSDM(B2, nullwerteB2),
  );
  console.log("outp", outp);
  // expected result for outp:
  // [
  // {
  //    deltaBieg: 0.09,
  //    elm: 0.284,
  //    max: 0.374,
  //    min: 0.194,
  //    plausibilität: 0
  // }, {
  //    deltaBieg: 0.391,
  //    elm: -0.05,
  //    max: 0.341,
  //    min: -0.441,
  //    plausibilität: 0
  // }, {
  //    deltaBieg: 0.414,
  //    elm: -0.025,
  //    max: 0.389,
  //    min: -0.439,
  //    plausibilität: 0
  // }
  // ]
};

// Tested ok:
// testBerechnung_DMS_1();

testBerechnung_DMS_SDM_2();

// not yet tested:
testBerechnung_SDM_1();
