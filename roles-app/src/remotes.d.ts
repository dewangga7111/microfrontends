declare module "shared_app/ConfirmationContext" {
  export const ConfirmationProvider: React.ComponentType<{ children: React.ReactNode }>;
  export const useConfirmation: () => {
    confirm: (params: {
      message: string;
      onConfirm: () => void;
      header?: string;
      cancelText?: string;
      confirmText?: string;
    }) => void;
  };
}

declare module "shared_app/ManagedPopover" {
  export const ManagedPopover: React.ComponentType<{ children: React.ReactNode, trigger: React.ReactNode, placement: string }>;
}

declare module "shared_app/Datatable" {
  import { TableColumnType, TableRowType } from "shared_app/types/table";
  export const Datatable: React.ComponentType<{
    columns: TableColumnType[];
    rows: TableRowType[];
    title?: string;
    emptyContent?: string;
    loading?: boolean;
    className?: string;
    page: number;
    totalPage: number;
    totalRows: number;
    doAdd: () => void;
    onPageChange: (page: number) => void;
    renderCell?: (item: TableRowType, columnKey: React.Key) => React.ReactNode;
  }>;
}

declare module "shared_app/types/table" {
  export interface TableColumnType {
    key: string;
    label: string;
    width?: string | number;
    align?: 'start' | 'center' | 'end';
  }
  export interface TableRowType {
    [key: string]: any;

  }
}