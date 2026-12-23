import { cn } from '@/_shared/lib/cn';
import {
  type DataTableColumn,
  renderCell,
  renderHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/_shared/ui/data-table-v2';

import type { Nature } from '../config/nature';

// 첫 칸의 왼쪽과 마지막 칸의 오른쪽은 여백이 없어 글자가 구분선 양 끝에 맞는다 (왼쪽은 페이지 제목과 같은 위치).
const CELL_PADDING_CLASS_NAME = cn('px-3 first:pl-0 last:pr-0');

// 줄에 링크가 없으므로 누를 수 있어 보이는 hover 배경을 뺀다
const BODY_ROW_CLASS_NAME = cn(
  '[@media(hover:hover)]:in-data-[slot=table-body]:hover:bg-background',
);

interface NatureTableProps {
  // 5열(NATURE_COLUMNS) 또는 3열(NATURE_COMPACT_COLUMNS)
  columns: readonly DataTableColumn<Nature>[];
  // 검색으로 거른 성격 (config 순서 그대로: 상승 능력치 순, 무보정은 맨 뒤)
  natures: readonly Nature[];
  className?: string;
}

// 성격 표: 정렬 없음. 머리글은 고정하지 않는다 (static)
export function NatureTable({ columns, natures, className }: NatureTableProps) {
  return (
    <Table columns={columns} className={className}>
      <TableHeader className="static">
        <TableRow className="in-data-[slot=table-header]:h-9">
          {columns.map((column) => (
            <TableHead
              key={column.id}
              className={cn(CELL_PADDING_CLASS_NAME, 'text-foreground/70')}
            >
              {renderHeader(column)}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {natures.map((nature) => (
          <TableRow key={nature.identifier} className={BODY_ROW_CLASS_NAME}>
            {columns.map((column) => (
              <TableCell key={column.id} className={CELL_PADDING_CLASS_NAME}>
                {renderCell(column, nature)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
