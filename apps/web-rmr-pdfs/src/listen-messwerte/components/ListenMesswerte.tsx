import { SelectionDmsSdmDistanzAndRegion } from "~/common/components/SelectionDmsSdmDistanzAndRegion";
import { SelectionDmsSdmDistanzAndRegionCard } from "~/common/components/SelectionDmsSdmDistanzAndRegionCard";
import { Main } from "~/common/components/wrappers/Main";
import { Page } from "~/common/components/wrappers/Page";
import { PageHeadline } from "~/common/components/wrappers/PageHeadline";
import { DatePickerInput } from "~/components/DatePicker";
import { Label } from "~/components/ui/label";
import { Switch } from "~/components/ui/switch";
import { UserActions } from "~/listen-common/components/UserActions";
import { AuswahlErgebnisCard } from "~/listen-common/components/wrappers/AuswahlErgebnisCard";
import { SelectionCard } from "~/listen-common/components/wrappers/SelectionCard";
import { UserActionsCard } from "~/listen-common/components/wrappers/UserActionsCard";
import { useListenMesswerteStore } from "../store";
import { MesswertDistanzstellenRange } from "./MesswertDistanzstellenRange";
import { MesswertMessstellenRange } from "./MesswertMessstellenRange";
import { SelectedMesswerteDistanz } from "./SelectedMesswerteDistanz";
import { SelectedMesswerteDmsOrSdm } from "./SelectedMesswerteDmsOrSdm";

export function ListenMesswerte() {
  const selectionState = useListenMesswerteStore();
  return (
    <Page>
      <PageHeadline>Listen Messwerte als PDF</PageHeadline>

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
          <div>
            <DatePickerInput
              label="Ab Datum"
              value={selectionState.fromDate}
              onChange={selectionState.setFromDate}
              className="w-75"
            />
          </div>
          {selectionState.messtyp === "Distanz" ? (
            ""
          ) : (
            <div className="flex items-center space-x-4">
              <Switch
                id="mit-weginformation"
                checked={selectionState.withWeginformation}
                onCheckedChange={(checked) =>
                  selectionState.setMitWeginformation(checked)
                }
              />
              <Label htmlFor="mit-weginformation">Mit Weginformationen</Label>
            </div>
          )}

          {selectionState.messtyp === "Distanz" ? (
            <MesswertDistanzstellenRange
              messtyp={selectionState.messtyp}
              region={selectionState.region}
              von={selectionState.von}
              bis={selectionState.bis}
              fromDate={selectionState.fromDate}
              setVon={selectionState.setVon}
              setBis={selectionState.setBis}
              setFromDate={selectionState.setFromDate}
            />
          ) : (
            <MesswertMessstellenRange
              messtyp={selectionState.messtyp}
              region={selectionState.region}
              von={selectionState.von}
              bis={selectionState.bis}
              fromDate={selectionState.fromDate}
              setVon={selectionState.setVon}
              setBis={selectionState.setBis}
              setFromDate={selectionState.setFromDate}
            />
          )}
        </SelectionCard>

        <AuswahlErgebnisCard
          messtyp={selectionState.messtyp}
          nullwerteOderProtokollwerte="Messwerte"
        >
          {selectionState.messtyp === "Distanz" ? (
            <SelectedMesswerteDistanz
              messtyp={selectionState.messtyp}
              von={selectionState.von}
              bis={selectionState.bis}
              fromDate={selectionState.fromDate}
              region={selectionState.region}
            />
          ) : (
            <SelectedMesswerteDmsOrSdm
              messtyp={selectionState.messtyp}
              von={selectionState.von}
              bis={selectionState.bis}
              fromDate={selectionState.fromDate}
              region={selectionState.region}
            />
          )}
        </AuswahlErgebnisCard>

        <UserActionsCard>
          <UserActions
            nullwerteOrMesswerte="messwerte"
            messtyp={selectionState.messtyp}
            region={selectionState.region}
            von={selectionState.von}
            bis={selectionState.bis}
            fromDate={selectionState.fromDate}
            withWeginformation={selectionState.withWeginformation}
            resetAuswahl={selectionState.resetAuswahl}
            reset={selectionState.reset}
            payloadType="PayloadListeMesswerte"
          />
        </UserActionsCard>
      </Main>
    </Page>
  );
}
