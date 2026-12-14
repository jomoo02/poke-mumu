import { memo } from 'react';

import { cn } from '@/_shared/lib/cn';

import type { TableColumn } from './table-column';
import {
  ALIGN_CLASS_NAME,
  BODY_CELL_CLASS_NAME,
  BODY_ROW_CLASS_NAME,
  CELL_CLASS_NAME,
  GRID_ROW_CLASS_NAME,
} from './table-layout';

interface TableRowProps<Row, K extends string> {
  row: Row;
  columns: readonly TableColumn<Row, K>[];
}

/**
 * 본문 줄 하나. 셀 내용은 열 설정의 cell이 정한다.
 * 줄 전체를 누르게 하려면 한 셀에 after:absolute inset-0 링크를 둔다 (BODY_ROW_CLASS_NAME의 relative가 기준)
 */
function TableRow<Row, K extends string>({
  row,
  columns,
}: TableRowProps<Row, K>) {
  return (
    <div
      data-slot="table-row"
      role="row"
      className={cn(
        GRID_ROW_CLASS_NAME,
        BODY_ROW_CLASS_NAME,
        // 터치 기기에서는 누른 뒤 회색이 남지 않게 hover가 있는 기기에서만
        '[@media(hover:hover)]:hover:bg-muted/70',
      )}
    >
      {columns.map(({ id, align = 'left', cell, cellClassName }) => (
        <div
          key={id}
          role="cell"
          className={cn(
            CELL_CLASS_NAME,
            BODY_CELL_CLASS_NAME,
            ALIGN_CLASS_NAME[align],
            cellClassName,
          )}
        >
          {cell(row)}
        </div>
      ))}
    </div>
  );
}

// memo는 제네릭을 잃으므로 원래 타입으로 되돌린다.
// 페이지가 바뀌어도 같은 행(row 참조)·같은 열 설정이면 다시 그리지 않는다
const MemoTableRow = memo(TableRow) as typeof TableRow;

interface TableRowsProps<Row, K extends string> {
  rows: readonly Row[];
  // 모듈 상수로 둔다: 같은 열 참조일 때만 줄을 다시 그리지 않는다
  columns: readonly TableColumn<Row, K>[];
  // 줄의 React key (기술 표는 identifier)
  getRowKey: (row: Row) => string;
}

// 본문 줄들. 셀은 열 정의의 cell로 그린다 (줄을 그리는 방법은 이것 하나: 열 정의를 건너뛰는 표를 만들지 않는다)
export function TableRows<Row, K extends string>({
  rows,
  columns,
  getRowKey,
}: TableRowsProps<Row, K>) {
  return rows.map((row) => (
    <MemoTableRow key={getRowKey(row)} row={row} columns={columns} />
  ));
}
