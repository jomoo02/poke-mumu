import { cn } from '@/_shared/lib/cn';
import { Button } from '@/_shared/ui/button';

import SortStateIcon from './sort-state-icon';
import type { SortOrder, SortState, TableColumn } from './table-column';
import {
  ALIGN_CLASS_NAME,
  CELL_CLASS_NAME,
  GRID_ROW_CLASS_NAME,
  HEADER_GROUP_CLASS_NAME,
  HEADER_ROW_CLASS_NAME,
} from './table-layout';

const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const;

interface TableHeaderProps<Row, K extends string> {
  columns: readonly TableColumn<Row, K>[];
  // 정렬 열이 없는 표는 넘기지 않는다 (그때는 모든 머리글이 글자만)
  sortState?: SortState<K>;
  onSort?: (sortKey: K) => void;
}

/**
 * 머리글 묶음 + 줄 (스크롤해도 사이트 헤더 아래 붙어 있는다). 열 정의 순서대로 칸을 그리고,
 * sortKey가 있는 열은 누르면 onSort(sortKey)를 부르는 정렬 버튼이 된다
 */
export function TableHeader<Row, K extends string>({
  columns,
  sortState,
  onSort,
}: TableHeaderProps<Row, K>) {
  return (
    <div
      data-slot="table-header"
      role="rowgroup"
      className={HEADER_GROUP_CLASS_NAME}
    >
      <div
        role="row"
        className={cn(GRID_ROW_CLASS_NAME, HEADER_ROW_CLASS_NAME)}
      >
        {columns.map(
          ({ id, header, sortKey, headClassName, align = 'left' }) => {
            const className = cn(
              CELL_CLASS_NAME,
              ALIGN_CLASS_NAME[align],
              headClassName,
            );

            if (!sortKey || !onSort) {
              return (
                <div key={id} role="columnheader" className={className}>
                  {header}
                </div>
              );
            }

            const order = sortState?.sort === sortKey ? sortState.order : null;

            return (
              <div
                key={id}
                role="columnheader"
                aria-sort={order ? ARIA_SORT[order] : 'none'}
                className={className}
              >
                <TableSortButton order={order} onClick={() => onSort(sortKey)}>
                  {header}
                </TableSortButton>
              </div>
            );
          },
        )}
      </div>
    </div>
  );
}

interface TableSortButtonProps {
  order: SortOrder | null;
  onClick: () => void;
  children: string;
}

// 머리글 안 정렬 버튼 [이름 ▴▾]. 좌우 여백을 -mx로 상쇄해 글자 위치가 정렬 없는 머리글과 같다
function TableSortButton({ order, onClick, children }: TableSortButtonProps) {
  return (
    <Button
      variant="ghost"
      onClick={onClick}
      className={cn(
        '-mx-2.5 h-9 cursor-pointer gap-1.5 rounded-lg px-2.5 font-medium',
      )}
    >
      {children}
      <SortStateIcon order={order} />
    </Button>
  );
}
