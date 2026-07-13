import type { DataTableColumn } from "../types";

import { RowActions } from "../row-actions/RowActions";
import type { RowAction } from "../row-actions/types";

interface CreateActionsColumnProps<T> {
  actions: RowAction<T>[];
}

export function createActionsColumn<T>({
  actions,
}: CreateActionsColumnProps<T>): DataTableColumn<T> {
  return {
    id: "__actions__",

    header: "",

    width: "72px",

    align: "center",

    sortable: false,

    cell: ({ row }) => (
      <RowActions
        row={row}
        actions={actions}
      />
    ),
  };
}