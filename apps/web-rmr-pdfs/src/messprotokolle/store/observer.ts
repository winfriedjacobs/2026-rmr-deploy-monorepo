import type { PayloadMessprotokoll } from "@apps/worker/queues/queue3-create-pdf/interfaces";
import { addJobToQueue3ServerFn } from "~/api/queue3";
import {
  createKeyFromMessungPair,
  type DictMessungen,
} from "~/messprotokolle/store/handleMessungProps";
import { toLocalISOStringWithOffset } from "~/utils/date";
import type {
  SelectionState,
  useDmsSdmMessprotokolleStore,
} from "../store/index";

export function observeStore(store: typeof useDmsSdmMessprotokolleStore) {
  // Only triggers when 'latestMessungSelected' changes
  return /* unsub = */ store.subscribe(
    (state: SelectionState) => state.dictMessungen,
    async (_current: DictMessungen, _previous: DictMessungen) => {
      // console.log(
      //   "YYY latestMessungSelected changed from",
      //   previous,
      //   "to",
      //   current,
      // );

      const messtyp = store.getState().messtyp;
      if (messtyp === null || typeof messtyp === "undefined") {
        return;
      }

      const latestMessungSelected = store.getState().latestMessungSelected;
      if (
        latestMessungSelected === null ||
        typeof latestMessungSelected === "undefined"
      ) {
        return;
      }

      const keyFromMessung = createKeyFromMessungPair(latestMessungSelected);

      const dictPdfOrders = store.getState().dictPdfOrders;
      const stateOfPdfCreation = dictPdfOrders[keyFromMessung];
      if (stateOfPdfCreation !== "SCHEDULED") {
        // otherwise undefined, "PROCESSING_STARTED" or "PROCESSING_FAILED"
        return; // then the PDF file has already been created or is currently being created
      }

      const payload: PayloadMessprotokoll = {
        typ: "PayloadMessprotokoll",
        payload: {
          messtyp,
          messstelle: latestMessungSelected[0],
          messdatumUhrzeit: toLocalISOStringWithOffset(
            latestMessungSelected[1],
          ),
        },
      };
      store.getState().pdfCreationStarted(keyFromMessung);
      const result = await addJobToQueue3ServerFn({ data: payload });
      if (result.status === "error") {
        store.getState().pdfCreationFailed(keyFromMessung);
      } else {
        store.getState().pdfCreationSucceeded(keyFromMessung);
      }
    },
  );
}
