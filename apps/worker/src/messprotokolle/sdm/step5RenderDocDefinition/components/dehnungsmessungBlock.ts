import { NOT_AVAILABLE } from "@packages/shared/constants.ts";
import { Stack } from "pdfmake-wrapper";
import type { DocModelDehnungsMessungB3B2SDM } from "~/messprotokolle/sdm/step4CreateDocModel/interfaces/docModel.ts";
import {
  basicMesswerteRowBottomAligned,
  basicMesswerteRowTopAligned,
  tableHeadRow,
  tableWrapper,
} from "./common/BasicMessungBlock";
import {
  renderInnerDatumElement,
  renderLabelElement,
} from "./common/subElements";
import { STRONG } from "./constants";

const TITLE = "Dehnungsmessung";

export function createPdfDataForDehnungsmessungBlockSDM(
  param: DocModelDehnungsMessungB3B2SDM,
): Stack {
  const { letzteMessung, aktuelleMessung } = param;

  return new Stack([
    renderLabelElement(TITLE, STRONG, true, false),

    tableWrapper(
      ["Messmarken:"],
      [tableHeadRow(["A", "B", "C", "D"], null)],
      true,
      true,
      120,
    ),

    tableWrapper(
      [
        renderLabelElement("Letzte Messung", null, false),
        renderInnerDatumElement(letzteMessung.datum || NOT_AVAILABLE),
      ],
      [
        basicMesswerteRowBottomAligned("LIGHT", [
          // Because here, when the values A, B, C and/or D are empty strings, we don't want empty frames,
          // so we convert them to nulls.
          // We may not test for letzteMessung.datum here, because in some cases this is empty
          // although A,B,C,D are not empty
          letzteMessung.A || null,
          letzteMessung.B || null,
          letzteMessung.C || null,
          letzteMessung.D || null,
        ]),
      ],
      true,
      false,
      120,
    ),
    tableWrapper(
      aktuelleMessung.datum
        ? [
            renderLabelElement("Aktuelle Messung", null, true),
            renderInnerDatumElement(aktuelleMessung.datum),
          ]
        : [
            renderLabelElement("Aktuelle Messung", null, true, true).margin([
              0, 5, 0, 0,
            ]),
          ],
      [
        aktuelleMessung.datum
          ? basicMesswerteRowBottomAligned(
              "STRONG",
              [
                aktuelleMessung.A,
                aktuelleMessung.B,
                aktuelleMessung.C,
                aktuelleMessung.D,
              ],
              true,
            )
          : basicMesswerteRowTopAligned("STRONG", [
              aktuelleMessung.A,
              aktuelleMessung.B,
              aktuelleMessung.C,
              aktuelleMessung.D,
            ]),
      ],
      true,
      false,
      120,
    ),
  ]);
}
