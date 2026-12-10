import type { ReactNode } from 'react';

type SortOrder = 'asc' | 'desc';

interface SortState<K extends string> {
  sort: K;
  order: SortOrder;
}

type ColumnAlign = 'left' | 'right';

interface TableColumn<Row, K extends string> {
  id: string;
  header: string;
  width: string;
  align?: ColumnAlign;
  sortKey?: K;
  cell: (row: Row) => ReactNode;
  headClassName?: string;
  cellClassName?: string;
  skeleton?: ReactNode;
}

export type { ColumnAlign, SortOrder, SortState, TableColumn };
