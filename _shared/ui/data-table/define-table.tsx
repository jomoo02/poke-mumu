import type { ReactNode } from 'react';

import { Table, TableEmpty } from './table';
import type { SortState, TableColumn } from './table-column';
import { TableHeader } from './table-header';
import { TableRows } from './table-row';
import {
  TableHeaderSkeleton,
  TableRowsSkeleton,
  TableSkeleton,
} from './table-skeleton';

interface DefineTableOptions {
  // 본문 줄 높이 (CSS 길이). 기본 72px. 표와 스켈레톤이 함께 쓴다
  rowHeight?: string;
}

// 정렬 열이 없는 표(정렬 키 K = never)는 머리글에 정렬 props를 넘기지 않는다
type TableHeaderSortProps<K extends string> = [K] extends [never]
  ? Record<never, never>
  : { sortState: SortState<K>; onSort: (sortKey: K) => void };

interface FrameProps {
  className?: string;
  children: ReactNode;
}

/**
 * 열 정의를 한 번만 받아, 그 열이 묶인 표 부품을 돌려준다. 모듈 맨 위에서 한 번 부른다 (렌더 안에서 부르면 부품이 매번 새로 생긴다).
 * 표·머리글·줄·빈 칸·스켈레톤이 같은 열·같은 줄 높이를 쓰므로 서로 어긋날 수 없다.
 * context 대신 closure로 묶는다: 행 타입(Row)·정렬 키(K)가 부품 props에 그대로 남는다
 *
 *   export const { Table: MoveTable, TableHeader: MoveTableHeader, … } = defineTable(COLUMNS);
 *
 *   <MoveTable>
 *     <MoveTableHeader sortState={…} onSort={…} />
 *     <TableBody>
 *       {rows.length === 0 ? <MoveTableEmpty>…</MoveTableEmpty>
 *         : <MoveTableRows rows={rows} getRowKey={…} />}
 *     </TableBody>
 *   </MoveTable>
 */
export function defineTable<Row, K extends string>(
  columns: readonly TableColumn<Row, K>[],
  { rowHeight }: DefineTableOptions = {},
) {
  function DefinedTable({ className, children }: FrameProps) {
    return (
      <Table columns={columns} rowHeight={rowHeight} className={className}>
        {children}
      </Table>
    );
  }

  function DefinedTableHeader(props: TableHeaderSortProps<K>) {
    return <TableHeader columns={columns} {...props} />;
  }

  function DefinedTableRows({
    rows,
    getRowKey,
  }: {
    rows: readonly Row[];
    // 줄의 React key
    getRowKey: (row: Row) => string;
  }) {
    return <TableRows rows={rows} columns={columns} getRowKey={getRowKey} />;
  }

  // 결과 없음 안내 (열 전체를 덮는 칸)
  function DefinedTableEmpty({ children }: { children: ReactNode }) {
    return <TableEmpty colSpan={columns.length}>{children}</TableEmpty>;
  }

  function DefinedTableSkeleton({ className, children }: FrameProps) {
    return (
      <TableSkeleton
        columns={columns}
        rowHeight={rowHeight}
        className={className}
      >
        {children}
      </TableSkeleton>
    );
  }

  function DefinedTableHeaderSkeleton() {
    return <TableHeaderSkeleton columns={columns} />;
  }

  // rowCount: 화면을 채울 만큼만 (실제 한 페이지 줄 수보다 적어도 된다)
  function DefinedTableRowsSkeleton({ rowCount }: { rowCount: number }) {
    return <TableRowsSkeleton columns={columns} rowCount={rowCount} />;
  }

  return {
    Table: DefinedTable,
    TableHeader: DefinedTableHeader,
    TableRows: DefinedTableRows,
    TableEmpty: DefinedTableEmpty,
    TableSkeleton: DefinedTableSkeleton,
    TableHeaderSkeleton: DefinedTableHeaderSkeleton,
    TableRowsSkeleton: DefinedTableRowsSkeleton,
  };
}
