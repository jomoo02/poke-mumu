import type { ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';

import type { SortState, TableColumn } from './table-column';
import TableHeader from './table-header';
import { CELL_CLASS_NAME, getTableColsStyle } from './table-layout';
import TableRow from './table-row';

interface TableProps<Row, K extends string> {
  columns: readonly TableColumn<Row, K>[];
  rows: readonly Row[];
  // 줄의 React key (기술 표는 identifier)
  getRowKey: (row: Row) => string;
  sortState: SortState<K>;
  onSort: (sortKey: K) => void;
  // 줄이 없을 때 본문 자리에 보일 내용 (결과 없음 안내)
  empty?: ReactNode;
  className?: string;
}

/**
 * div + role로 만든 표 (grid라 열 너비를 머리글·줄이 함께 쓴다).
 * --table-cols는 여기 한 번만 건다: 머리글·줄·스켈레톤은 grid-cols-(--table-cols)로 물려받는다
 */
export default function Table<Row, K extends string>({
  columns,
  rows,
  getRowKey,
  sortState,
  onSort,
  empty,
  className,
}: TableProps<Row, K>) {
  return (
    <div
      role="table"
      style={getTableColsStyle(columns)}
      className={cn('w-full', className)}
    >
      <TableHeader columns={columns} sortState={sortState} onSort={onSort} />
      <div role="rowgroup" className="isolate">
        {rows.length === 0 && empty ? (
          <div role="row">
            <div
              role="cell"
              aria-colspan={columns.length}
              className={CELL_CLASS_NAME}
            >
              {empty}
            </div>
          </div>
        ) : (
          rows.map((row) => (
            <TableRow key={getRowKey(row)} row={row} columns={columns} />
          ))
        )}
      </div>
    </div>
  );
}
