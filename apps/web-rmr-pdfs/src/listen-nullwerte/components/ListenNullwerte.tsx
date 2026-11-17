import { SelectionDmsSdmDistanzAndRegion } from "~/common/components/SelectionDmsSdmDistanzAndRegion";
import { SelectionDmsSdmDistanzAndRegionCard } from "~/common/components/SelectionDmsSdmDistanzAndRegionCard";
import { Main } from "~/common/components/wrappers/Main";
import { Page } from "~/common/components/wrappers/Page";
import { PageHeadline } from "~/common/components/wrappers/PageHeadline";
import { UserActions } from "~/listen-common/components/UserActions";
import { AuswahlErgebnisCard } from "~/listen-common/components/wrappers/AuswahlErgebnisCard";
import { SelectionCard } from "~/listen-common/components/wrappers/SelectionCard";
import { UserActionsCard } from "~/listen-common/components/wrappers/UserActionsCard";
import { NullwertDistanzstellenRange } from "~/listen-nullwerte/components/NullwertDistanzstellenRange";
import { SelectedNullwerteDistanz } from "~/listen-nullwerte/components/SelectedNullwerteDistanz";
import { useListenNullwerteStore } from "../store";
import { NullwertMessstellenRange } from "./NullwertMessstellenRange";
import { SelectedNullwerteDmsOrSdm } from "./SelectedNullwerteDmsOrSdm";

export function ListenNullwerte() {
  const selectionState = useListenNullwerteStore();

  return (
    <Page>
      <PageHeadline>Listen Nullwerte als PDF</PageHeadline>

      <SelectionDmsSdmDistanzAndRegionCard>
        <SelectionDmsSdmDistanzAndRegion
          messtyp={selectionState.messtyp}
          withDistanz={true}
          region={selectionState.region}
          setMesstyp={selectionState.setMesstyp}
          setRegion={selectionState.setRegion}
        />
      </SelectionDmsSdmDistanzAndRegionCard>

      <Main>
        <SelectionCard messtyp={selectionState.messtyp}>
          {selectionState.messtyp === "Distanz" ? (
            <NullwertDistanzstellenRange
              messtyp={selectionState.messtyp}
              region={selectionState.region}
              von={selectionState.von}
              bis={selectionState.bis}
              setVon={selectionState.setVon}
              setBis={selectionState.setBis}
            />
          ) : (
            <NullwertMessstellenRange
              messtyp={selectionState.messtyp}
              region={selectionState.region}
              von={selectionState.von}
              bis={selectionState.bis}
              setVon={selectionState.setVon}
              setBis={selectionState.setBis}
            />
          )}
        </SelectionCard>

        <AuswahlErgebnisCard
          messtyp={selectionState.messtyp}
          nullwerteOderProtokollwerte="Nullwerte"
        >
          {selectionState.messtyp === "Distanz" ? (
            <SelectedNullwerteDistanz
              messtyp={selectionState.messtyp}
              von={selectionState.von}
              bis={selectionState.bis}
              region={selectionState.region}
            />
          ) : (
            <SelectedNullwerteDmsOrSdm
              messtyp={selectionState.messtyp}
              von={selectionState.von}
              bis={selectionState.bis}
              region={selectionState.region}
            />
          )}
        </AuswahlErgebnisCard>

        <UserActionsCard>
          <UserActions
            nullwerteOrMesswerte="nullwerte"
            messtyp={selectionState.messtyp}
            region={selectionState.region}
            von={selectionState.von}
            bis={selectionState.bis}
            resetAuswahl={selectionState.resetAuswahl}
            reset={selectionState.reset}
            payloadType="PayloadListeNullwerte"
          />
        </UserActionsCard>
      </Main>
    </Page>
  );
}
