import { SelectionDmsSdmDistanzAndRegion } from "~/common/components/SelectionDmsSdmDistanzAndRegion";
import { SelectionDmsSdmDistanzAndRegionCard } from "~/common/components/SelectionDmsSdmDistanzAndRegionCard";
import { Main } from "~/common/components/wrappers/Main";
import { Page } from "~/common/components/wrappers/Page";
import { PageHeadline } from "~/common/components/wrappers/PageHeadline";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Separator } from "~/components/ui/separator";
import { MessungenUrlsTreeView } from "../components/MessungenUrlsTreeView";
import { useDmsSdmMessprotokolleStore } from "../store";
import { Messstellen } from "./Messstellen";
import { Messungen } from "./Messungen";
import { UserActions } from "./UserActions";

export function Messprotokolle() {
  const selectionState = useDmsSdmMessprotokolleStore();
  return (
    <Page>
      <PageHeadline>Messprotokolle als PDF</PageHeadline>

      <SelectionDmsSdmDistanzAndRegionCard>
        <SelectionDmsSdmDistanzAndRegion
          messtyp={selectionState.messtyp}
          withDistanz={false}
          region={selectionState.region}
          setMesstyp={selectionState.setMesstyp}
          setRegion={selectionState.setRegion}
        />
      </SelectionDmsSdmDistanzAndRegionCard>

      <Main>
        <Card className="shadow-md w-120 flex-none gap-0">
          <CardHeader className="py-4 border-b mb-4">
            <CardTitle className="text-xl">Messungen auswählen</CardTitle>
          </CardHeader>

          <CardContent className="pt-2 flex flex-row items-start justify-center gap-8 font-narrow">
            <Messstellen
              messtyp={selectionState.messtyp}
              region={selectionState.region}
              numbers={selectionState.numbers}
              setNumber={selectionState.setNumber}
            />
            <Separator orientation="vertical" className="h-auto self-stretch" />
            <Messungen
              messtyp={selectionState.messtyp}
              dictMessungen={selectionState.dictMessungen}
              numbers={selectionState.numbers}
              toggleMessung={selectionState.toggleMessung}
            />
          </CardContent>
        </Card>

        <Card className="shadow-md w-120 flex-none gap-2">
          <CardHeader className="py-4 border-b mb-4">
            <CardTitle className="text-xl">
              Ausgewählte Messungen {selectionState.messtyp}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <MessungenUrlsTreeView
              messtyp={selectionState.messtyp}
              groupedMessungen={selectionState.groupedMessungen}
              dictPdfOrders={selectionState.dictPdfOrders}
              unselectMessung={selectionState.unselectMessung}
            />
          </CardContent>
        </Card>
        <Card className="shadow-md h-fit gap-2">
          <CardHeader className="py-4 border-b mb-4">
            <CardTitle className="text-xl">Aktionen</CardTitle>
          </CardHeader>
          <CardContent>
            <UserActions
              messtyp={selectionState.messtyp}
              region={selectionState.region}
              numbers={selectionState.numbers}
              dictMessungen={selectionState.dictMessungen}
              dictPdfOrders={selectionState.dictPdfOrders}
              resetMessungen={selectionState.resetMessungen}
              reset={selectionState.reset}
            />
          </CardContent>
        </Card>
      </Main>
    </Page>
  );
}
