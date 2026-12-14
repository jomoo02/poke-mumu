import type { ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';

import { CELL_CLASS_NAME, getTableStyle } from './table-layout';

interface TableProps {
  // 열 정의 (너비만 읽는다). TableHeader·TableRows에 넘기는 것과 같은 모듈 상수를 넘긴다: 다르면 열이 어긋난다
  columns: readonly { width: string }[];
  // 본문 줄 높이 (CSS 길이). 기본 72px. 스켈레톤에도 같은 값을 넘긴다
  rowHeight?: string;
  className?: string;
  // TableHeader · TableBody
  children: ReactNode;
}

/**
 * div + role로 만든 표 (컴파운드). grid라 열 너비를 머리글·줄이 함께 쓴다.
 * --table-cols·--table-row-height는 여기 한 번만 건다: 머리글·줄은 grid-cols-(--table-cols)·h-(--table-row-height)로 물려받는다
 *
 *   <Table columns={COLUMNS}>
 *     <TableHeader columns={COLUMNS} sortState={…} onSort={…} />
 *     <TableBody>
 *       {rows.length === 0 ? <TableEmpty colSpan={COLUMNS.length}>…</TableEmpty>
 *         : <TableRows rows={rows} columns={COLUMNS} getRowKey={…} />}
 *     </TableBody>
 *   </Table>
 */
export function Table({ columns, rowHeight, className, children }: TableProps) {
  return (
    <div
      data-slot="table"
      role="table"
      style={getTableStyle(columns, rowHeight)}
      className={cn('w-full', className)}
    >
      {children}
    </div>
  );
}

// 본문 묶음 (TableRows · TableEmpty, 나중에 묶음 줄)
export function TableBody({ children }: { children: ReactNode }) {
  return (
    <div data-slot="table-body" role="rowgroup" className="isolate">
      {children}
    </div>
  );
}

interface TableEmptyProps {
  // 열 수 (열 정의의 length). 보조기술에 열 전체를 덮는 칸으로 알린다
  colSpan: number;
  // 결과 없음 안내
  children: ReactNode;
}

// 줄이 없을 때 본문 자리에 열 전체 너비로 보이는 칸 (머리글은 남는다)
export function TableEmpty({ colSpan, children }: TableEmptyProps) {
  return (
    <div data-slot="table-empty" role="row">
      <div role="cell" aria-colspan={colSpan} className={CELL_CLASS_NAME}>
        {children}
      </div>
    </div>
  );
}
