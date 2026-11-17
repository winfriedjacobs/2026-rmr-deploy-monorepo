import {
  DMS_SDM,
  DMS_SDM_DISTANZ,
} from "@packages/shared/common/constants/dmsOrSdm";
import { LIST_OF_REGIONS } from "@packages/shared/common/constants/regions";
import type React from "react";
import { Button } from "~/components/ui/button";
import { ButtonGroup } from "~/components/ui/button-group";
import type { SelectionState } from "~/messprotokolle/store"; // TODO

export type SelectionDmsSdmDistanzAndRegionProps = Pick<
  SelectionState,
  "messtyp" | "region" | "setMesstyp" | "setRegion"
> & {
  withDistanz: boolean;
};

export const SelectionDmsSdmDistanzAndRegion: React.FC<
  SelectionDmsSdmDistanzAndRegionProps
> = ({ messtyp, region, setMesstyp, setRegion, withDistanz }) => {
  const label1 = "Typ";
  const label2 = "Bereich";
  const options = withDistanz ? DMS_SDM_DISTANZ : DMS_SDM;
  return (
    <div className="flex flex-row flex-wrap items-center gap-x-12 gap-y-4 text-[17px]">
      <div className="flex flex-row items-center gap-3">
        <div className="text-[17px] font-medium">{label1}</div>
        <ButtonGroup orientation="horizontal">
          {options.map((currentTyp) => (
            <Button
              key={currentTyp}
              variant={messtyp === currentTyp ? "default" : "outline"}
              onClick={() => setMesstyp(currentTyp)}
              className="text-[17px]"
            >
              {currentTyp}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      <div className="flex flex-row items-center gap-3">
        <div className="text-[17px] font-medium">{label2}</div>
        <ButtonGroup orientation="horizontal">
          {LIST_OF_REGIONS.map((r) => (
            <Button
              key={r}
              variant={region === r ? "default" : "outline"}
              onClick={() => setRegion(r)}
              className="text-[17px]"
            >
              {r}
            </Button>
          ))}
        </ButtonGroup>
      </div>
    </div>
  );
};
