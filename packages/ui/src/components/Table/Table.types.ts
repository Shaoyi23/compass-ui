import type {
  DataGridProps,
  GridColDef,
  GridPaginationModel,
  GridRowParams
} from "@mui/x-data-grid";
import type { ReactNode } from "react";

export interface TableProps
  extends Omit<
    DataGridProps,
    "columns" | "rows" | "paginationModel" | "onPaginationModelChange" | "onRowClick"
  > {
  columns: GridColDef[];
  rows: DataGridProps["rows"];
  title?: ReactNode;
  toolbar?: ReactNode;
  emptyText?: ReactNode;
  paginationModel?: GridPaginationModel;
  onPaginationModelChange?: (model: GridPaginationModel) => void;
  onRowClick?: (params: GridRowParams) => void;
}

