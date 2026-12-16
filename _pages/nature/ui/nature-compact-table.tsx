import type { ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';
import {
  defineTable,
  TableBody,
  type TableColumn,
} from '@/_shared/ui/data-table';

import type { Nature } from '../config/nature';

import { NatureStatChange } from './nature-stat-change';

// 좁은 화면이라 칸 좌우 여백을 기본(16px)보다 줄여 이름 칸을 넓힌다
const CELL_PADDING_CLASS_NAME = cn('px-3');

// 상승·하락 열: 가장 긴 칸(특수공격 ⇊, 약 72px) + 좌우 여백 24px = 6rem 아래로는 줄지 않는다.
// min-content는 쓰지 않는다: 줄마다 grid가 따로라 줄마다 열 폭이 달라져 어긋난다
const STAT_COLUMN_WIDTH = 'minmax(6rem,1fr)';

/**
 * lg 미만 성격 표의 열: 성격(이름 / 영어 · 일본어 2줄) · 상승 · 하락. 정렬 없음.
 * 화면이 넓어지면 세 열이 2 : 1 : 1로 함께 커지고, 좁으면 상승·하락은 최소 폭을 지키고 이름 칸이 줄어든다 (영어 · 일본어 줄 끝이 잘릴 수 있다).
 * 모듈 상수로 둔다: TableRow의 memo가 같은 참조일 때만 다시 그리지 않으므로
 */
const NATURE_COMPACT_TABLE_COLUMNS: readonly TableColumn<Nature, never>[] = [
  {
    id: 'name',
    header: '성격',
    width: 'minmax(0,2fr)',
    cell: (nature) => (
      <div className="flex flex-col gap-0.5">
        <span className="truncate font-medium">{nature.ko}</span>
        <span className="truncate text-sm text-foreground/70">
          {`${nature.en} · ${nature.ja}`}
        </span>
      </div>
    ),
    headClassName: CELL_PADDING_CLASS_NAME,
    cellClassName: CELL_PADDING_CLASS_NAME,
  },
  {
    id: 'up',
    header: '상승',
    width: STAT_COLUMN_WIDTH,
    cell: (nature) => <NatureStatChange stat={nature.up} direction="up" />,
    headClassName: CELL_PADDING_CLASS_NAME,
    cellClassName: CELL_PADDING_CLASS_NAME,
  },
  {
    id: 'down',
    header: '하락',
    width: STAT_COLUMN_WIDTH,
    cell: (nature) => <NatureStatChange stat={nature.down} direction="down" />,
    headClassName: CELL_PADDING_CLASS_NAME,
    cellClassName: CELL_PADDING_CLASS_NAME,
  },
];

// 이름 칸이 2줄이라 기본 줄 높이(72px)를 그대로 쓴다
const {
  Table: NatureCompactTableFrame,
  TableHeader: NatureCompactTableHeader,
  TableRows: NatureCompactTableRows,
  TableEmpty: NatureCompactTableEmpty,
} = defineTable(NATURE_COMPACT_TABLE_COLUMNS);

interface NatureCompactTableProps {
  // 검색으로 거른 성격
  natures: readonly Nature[];
  // 결과가 없을 때 본문 자리에 보일 안내 (머리글은 남는다)
  empty: ReactNode;
  className?: string;
}

// lg 미만 성격 표 (3열). 25줄뿐이라 머리글을 고정하지 않는다
export function NatureCompactTable({
  natures,
  empty,
  className,
}: NatureCompactTableProps) {
  return (
    <div className={className}>
      <NatureCompactTableFrame className="[&_[data-slot=table-header]]:static">
        <NatureCompactTableHeader />
        <TableBody>
          {natures.length === 0 ? (
            <NatureCompactTableEmpty>{empty}</NatureCompactTableEmpty>
          ) : (
            <NatureCompactTableRows
              rows={natures}
              getRowKey={(nature) => nature.identifier}
            />
          )}
        </TableBody>
      </NatureCompactTableFrame>
    </div>
  );
}
