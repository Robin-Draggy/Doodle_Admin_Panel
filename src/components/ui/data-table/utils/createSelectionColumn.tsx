import type { DataTableColumn } from "../types";
import { SelectionCheckbox } from "./selectionCheckbox";

type RowId = string | number;

interface CreateSelectionColumnProps<T> {
  allSelected: boolean;
  partiallySelected: boolean;
  toggleAll: () => void;
  isSelected: (id: RowId) => boolean;
  toggleRow: (id: RowId) => void;
  getRowId: (row: T) => RowId;
}

export function createSelectionColumn<T>({
  allSelected,
  partiallySelected,
  toggleAll,
  isSelected,
  toggleRow,
  getRowId,
}: CreateSelectionColumnProps<T>): DataTableColumn<T> {
  return {
    id: "__selection__",

    header: (
      <SelectionCheckbox
        checked={allSelected}
        indeterminate={partiallySelected}
        onChange={toggleAll}
        ariaLabel="Select all rows"
      />
    ),

    width: "56px",

    align: "center",

    sortable: false,

    cell: ({ row }) => {
      const id = getRowId(row);

      return (
        <SelectionCheckbox
          checked={isSelected(id)}
          onChange={() => {
            toggleRow(id);
          }}
          ariaLabel="Select row"
        />
      );
    },
  };
}
