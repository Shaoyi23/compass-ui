import { type ReactNode } from "react";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import {
  DataGrid,
  type DataGridProps,
  type GridPaginationModel
} from "@mui/x-data-grid";
import { tokens } from "../../tokens";
import type { TableProps } from "./Table.types";

const TableShell = styled(Paper)({
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing[4],
  padding: tokens.spacing[5],
  border: `1px solid ${tokens.colors.neutral[200]}`,
  boxShadow: tokens.shadows.xs
});

const DataGridRoot = styled("div")({
  width: "100%",
  "& .MuiDataGrid-root": {
    border: "none"
  },
  "& .MuiDataGrid-columnHeaders": {
    backgroundColor: tokens.colors.neutral[50],
    borderBottom: `1px solid ${tokens.colors.neutral[200]}`
  },
  "& .MuiDataGrid-cell": {
    borderColor: tokens.colors.neutral[200]
  },
  "& .MuiDataGrid-row:hover": {
    backgroundColor: tokens.colors.neutral[50]
  },
  "& .MuiDataGrid-footerContainer": {
    borderTop: `1px solid ${tokens.colors.neutral[200]}`
  }
});

const EmptyStateRoot = styled(Stack)({
  minHeight: 220,
  color: tokens.colors.neutral[600]
});

const EmptyState = ({ emptyText }: { emptyText: ReactNode }) => (
  <EmptyStateRoot alignItems="center" justifyContent="center" spacing={1}>
    <Typography variant="body1">{emptyText}</Typography>
  </EmptyStateRoot>
);

export const Table = ({
  title,
  toolbar,
  columns,
  rows,
  emptyText = "No data available",
  paginationModel = { page: 0, pageSize: 10 },
  onPaginationModelChange,
  onRowClick,
  disableColumnMenu = true,
  disableRowSelectionOnClick = true,
  pageSizeOptions = [10, 20, 50],
  ...props
}: TableProps) => {
  const slotProps: DataGridProps["slotProps"] = {
    loadingOverlay: {
      variant: "linear-progress",
      noRowsVariant: "linear-progress"
    }
  };

  return (
    <TableShell>
      {(title || toolbar) && (
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          spacing={2}
        >
          {title ? <Typography variant="h3">{title}</Typography> : <span />}
          {toolbar}
        </Stack>
      )}

      <DataGridRoot>
        <DataGrid
          autoHeight
          columns={columns}
          rows={rows}
          pagination
          paginationModel={paginationModel}
          onPaginationModelChange={onPaginationModelChange}
          onRowClick={onRowClick}
          disableColumnMenu={disableColumnMenu}
          disableRowSelectionOnClick={disableRowSelectionOnClick}
          pageSizeOptions={pageSizeOptions}
          slots={{
            noRowsOverlay: () => <EmptyState emptyText={emptyText} />
          }}
          slotProps={slotProps}
          {...props}
        />
      </DataGridRoot>
    </TableShell>
  );
};

export type { GridPaginationModel };
