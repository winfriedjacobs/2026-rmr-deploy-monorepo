import type { SDMMesswerteSetOnlyNulls } from "~/messprotokolle/sdm/step4CreateDocModel/interfaces/messungen.ts";

export function empty_sdm_messwerte_set(): SDMMesswerteSetOnlyNulls {
  // const PLACEHOLDER_FOR_EMPTY_VALUE = NOT_AVAILABLE; // shows a box with "n/a" in the document
  // const PLACEHOLDER_FOR_EMPTY_VALUE = " "; // shows an empty box/rectangle in the document
  const PLACEHOLDER_FOR_EMPTY_VALUE = null; // invisible: shows no box/rectangle in the document

  return {
    B2: [
      PLACEHOLDER_FOR_EMPTY_VALUE,
      PLACEHOLDER_FOR_EMPTY_VALUE,
      PLACEHOLDER_FOR_EMPTY_VALUE,
      PLACEHOLDER_FOR_EMPTY_VALUE,
    ],
    B3: [PLACEHOLDER_FOR_EMPTY_VALUE, null, null, PLACEHOLDER_FOR_EMPTY_VALUE],
  };
}
