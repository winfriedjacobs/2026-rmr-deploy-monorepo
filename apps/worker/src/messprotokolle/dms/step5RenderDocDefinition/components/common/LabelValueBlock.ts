import { type Table, Txt } from "pdfmake-wrapper";
import type { BORDER_TYPE } from "./interfaces";
import { renderLabelValuePair } from "./subElements";

interface RenderRowOptions {
  border?: BORDER_TYPE;
  isBold?: boolean;
  labelIsBold?: boolean;
  widthOfValueBox?: number | null;
}

export function createRowFromDictionary(
  record: Record<string, string>,
  options: RenderRowOptions = {},
): (Txt | Table)[] {
  const pairsOfArrays = Object.entries(record);
  return renderRowFromArray(pairsOfArrays, options);
}

function renderEmptyITextPair(): [Txt, Txt] {
  return [new Txt(""), new Txt("")];
}

export function renderRowFromArray(
  pairsOfDict: ([string, string] | null)[],
  options: RenderRowOptions = {},
): (Txt | Table)[] {
  const {
    border,
    isBold = true,
    labelIsBold = true,
    widthOfValueBox = null,
  } = options;

  const pairs = pairsOfDict.map((elem) => {
    if (elem === null) {
      return renderEmptyITextPair();
    }

    const [label, value] = elem;
    return renderLabelValuePair(
      label,
      value,
      border,
      isBold,
      widthOfValueBox,
      labelIsBold,
    );
  });

  return pairs.flat(); // creates a flat array from an array of pairs
}
