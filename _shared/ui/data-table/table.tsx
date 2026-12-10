import type { ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';

import type { SortState, TableColumn } from './table-column';
import TableHeader from './table-header';
import { CELL_CLASS_NAME, getTableStyle } from './table-layout';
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
  // 본문 줄 높이 (CSS 길이). 기본 72px. 스켈레톤에도 같은 값을 넘긴다
  rowHeight?: string;
  className?: string;
}

/**
 * div + role로 만든 표 (grid라 열 너비를 머리글·줄이 함께 쓴다).
 * --table-cols·--table-row-height는 여기 한 번만 건다: 머리글·줄은 grid-cols-(--table-cols)·h-(--table-row-height)로 물려받는다
 */
export default function Table<Row, K extends string>({
  columns,
  rows,
  getRowKey,
  sortState,
  onSort,
  empty,
  rowHeight,
  className,
}: TableProps<Row, K>) {
  return (
    <div
      role="table"
      style={getTableStyle(columns, rowHeight)}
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
