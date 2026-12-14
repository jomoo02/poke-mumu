import type { ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';
import { SkeletonLine } from '@/_shared/ui/skeleton';

import SortStateIcon from './sort-state-icon';
import type { TableColumn } from './table-column';
import {
  ALIGN_CLASS_NAME,
  BODY_CELL_CLASS_NAME,
  BODY_ROW_CLASS_NAME,
  CELL_CLASS_NAME,
  GRID_ROW_CLASS_NAME,
  HEADER_GROUP_CLASS_NAME,
  HEADER_ROW_CLASS_NAME,
  getTableStyle,
} from './table-layout';

interface TableSkeletonProps {
  // 표(Table)에 넘긴 것과 같은 열 정의 (너비만 읽는다)
  columns: readonly { width: string }[];
  // 표(Table)에 넘긴 것과 같은 값. 기본 72px
  rowHeight?: string;
  className?: string;
  // TableHeaderSkeleton · TableRowsSkeleton
  children: ReactNode;
}

// 열에 skeleton이 없을 때 쓰는 한 줄 막대
const DEFAULT_CELL_SKELETON = <SkeletonLine className="w-3/4" />;

/**
 * 표와 같은 열 너비·줄 높이 변수로 자리를 잡는 틀 (로딩이 끝나도 열 너비·줄 높이·머리글 모양이 움직이지 않는다).
 * 화면에는 보이지만 보조기술에는 숨긴다: '불러오는 중' 알림은 쓰는 쪽이 한 번만 둔다
 *
 *   <TableSkeleton columns={COLUMNS}>
 *     <TableHeaderSkeleton columns={COLUMNS} />
 *     <TableRowsSkeleton columns={COLUMNS} rowCount={10} />
 *   </TableSkeleton>
 */
export function TableSkeleton({
  columns,
  rowHeight,
  className,
  children,
}: TableSkeletonProps) {
  return (
    <div
      data-slot="table-skeleton"
      aria-hidden
      style={getTableStyle(columns, rowHeight)}
      className={cn('w-full', className)}
    >
      {children}
    </div>
  );
}

interface TableHeaderSkeletonProps<Row, K extends string> {
  columns: readonly TableColumn<Row, K>[];
}

// 머리글은 실제 글자로 그린다. 정렬 열은 누를 수 없는 글자 + 꺼진 삼각형 (지금 정렬은 아직 모른다)
export function TableHeaderSkeleton<Row, K extends string>({
  columns,
}: TableHeaderSkeletonProps<Row, K>) {
  return (
    <div className={HEADER_GROUP_CLASS_NAME}>
      <div className={cn(GRID_ROW_CLASS_NAME, HEADER_ROW_CLASS_NAME)}>
        {columns.map(
          ({ id, header, align = 'left', sortKey, headClassName }) => (
            <div
              key={id}
              className={cn(
                CELL_CLASS_NAME,
                ALIGN_CLASS_NAME[align],
                headClassName,
              )}
            >
              {sortKey ? (
                // 실제 정렬 버튼(h-9 gap-1.5, 좌우 여백은 -mx로 상쇄)과 같은 글자·삼각형 위치
                <span className="inline-flex h-9 items-center gap-1.5">
                  {header}
                  <SortStateIcon order={null} />
                </span>
              ) : (
                header
              )}
            </div>
          ),
        )}
      </div>
    </div>
  );
}

interface TableRowsSkeletonProps<Row, K extends string> {
  columns: readonly TableColumn<Row, K>[];
  // 화면을 채울 만큼만 (실제 한 페이지 줄 수보다 적어도 된다)
  rowCount: number;
}

// 본문 줄 자리. 칸은 열의 skeleton (없으면 한 줄 막대). hover 회색은 붙이지 않는다
export function TableRowsSkeleton<Row, K extends string>({
  columns,
  rowCount,
}: TableRowsSkeletonProps<Row, K>) {
  return Array.from({ length: rowCount }, (_, index) => (
    <div key={index} className={cn(GRID_ROW_CLASS_NAME, BODY_ROW_CLASS_NAME)}>
      {columns.map(({ id, align = 'left', cellClassName, skeleton }) => (
        <div
          key={id}
          className={cn(
            CELL_CLASS_NAME,
            BODY_CELL_CLASS_NAME,
            ALIGN_CLASS_NAME[align],
            cellClassName,
          )}
        >
          {skeleton ?? DEFAULT_CELL_SKELETON}
        </div>
      ))}
    </div>
  ));
}
