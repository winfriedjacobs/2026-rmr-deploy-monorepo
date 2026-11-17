import { Table } from "~/components/ui/table";
import { MesskofferDataTableBody } from "~/messkoffer/components/messkofferDataTable/tableHeadAndBody/messkofferDataTableBody";
import { MesskofferDataTableHeader } from "~/messkoffer/components/messkofferDataTable/tableHeadAndBody/messkofferDataTableHeader";

export function MesskofferDataTable() {
  return (
    <Table className="border-collapse border border-border">
      <MesskofferDataTableHeader />
      <MesskofferDataTableBody />
    </Table>
  );
}
