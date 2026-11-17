import { NOT_AVAILABLE } from "@packages/shared/constants.ts";
import { Stack, Txt } from "pdfmake-wrapper";
import type { DocModelNullwerteSDM } from "~/messprotokolle/sdm/step4CreateDocModel/interfaces/docModel.ts";
import {
  basicMesswerteRowTopAligned,
  tableHeadRow,
  tableWrapper,
} from "./common/BasicMessungBlock";
import {
  renderInnerDatumElement,
  renderLabelElement,
  renderValueElement,
} from "./common/subElements";
import { STRONG } from "./constants";

const TITLE = "Nullwerte";
const WIDTH_OF_FIRST_COLUMN = 120;

export function createPdfDataForNullwerteBlockSDM(
  params: DocModelNullwerteSDM,
): Stack {
  return new Stack([
    renderLabelElement(TITLE, STRONG, true, false),

    tableWrapper(
      [renderInnerDatumElement(params.datum || NOT_AVAILABLE)],
      [
        [
          new Txt("Anlass:").bold().margin([0, 8.5, 0, 0]),
          renderValueElement(params.anlass, "LIGHT", 200, false).margin(5),
        ],
      ],
      true,
      true,
      WIDTH_OF_FIRST_COLUMN,
    ),

    tableWrapper(
      ["Messmarken:"],
      [tableHeadRow(["A", "B", "C", "D"], null)],
      true,
      true,
      WIDTH_OF_FIRST_COLUMN,
    ),

    tableWrapper(
      ["Nullmess. mit Gerät B2:"],
      [
        basicMesswerteRowTopAligned("LIGHT", [
          params.B2.A,
          params.B2.B,
          params.B2.C,
          params.B2.D,
        ]),
      ],
      true,
      true,
      WIDTH_OF_FIRST_COLUMN,
    ),

    tableWrapper(
      ["Nullmess. mit Gerät B3:"],
      [
        basicMesswerteRowTopAligned("LIGHT", [
          params.B3.A,
          params.B3.B,
          params.B3.C,
          params.B3.D,
        ]),
      ],
      true,
      true,
      WIDTH_OF_FIRST_COLUMN,
    ),
  ]);
}
