import type { ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';
import {
  defineTable,
  TableBody,
  type TableColumn,
} from '@/_shared/ui/data-table';

import type { Nature } from '../config/nature';

import { NatureStatChange } from './nature-stat-change';

/**
 * 성격 표의 열 (배열 순서 = 화면 순서): 성격 · 영어 · 일본어 · 상승 · 하락. 정렬 없음.
 * 모듈 상수로 둔다: TableRow의 memo가 같은 참조일 때만 다시 그리지 않으므로
 */
const NATURE_TABLE_COLUMNS: readonly TableColumn<Nature, never>[] = [
  {
    id: 'name',
    header: '성격',
    width: 'minmax(6.5rem,1fr)',
    cell: (nature) => nature.ko,
    cellClassName: cn('truncate font-medium'),
  },
  {
    id: 'en',
    header: '영어',
    width: 'minmax(5.5rem,1fr)',
    cell: (nature) => nature.en,
    cellClassName: cn('truncate'),
  },
  {
    id: 'ja',
    header: '일본어',
    width: 'minmax(6.5rem,1fr)',
    cell: (nature) => nature.ja,
    cellClassName: cn('truncate'),
  },
  {
    id: 'up',
    header: '상승',
    width: 'minmax(6.5rem,1fr)',
    cell: (nature) => <NatureStatChange stat={nature.up} direction="up" />,
  },
  {
    id: 'down',
    header: '하락',
    width: 'minmax(6.5rem,1fr)',
    cell: (nature) => <NatureStatChange stat={nature.down} direction="down" />,
  },
];

// 한 줄짜리 칸만 있어 기본(72px)보다 낮게
const {
  Table: NatureTableFrame,
  TableHeader: NatureTableHeader,
  TableRows: NatureTableRows,
  TableEmpty: NatureTableEmpty,
} = defineTable(NATURE_TABLE_COLUMNS, { rowHeight: '3.5rem' });

interface NatureTableProps {
  // 검색으로 거른 성격 (config 순서 그대로: 상승 능력치 순, 무보정은 맨 뒤)
  natures: readonly Nature[];
  // 결과가 없을 때 본문 자리에 보일 안내 (머리글은 남는다)
  empty: ReactNode;
  className?: string;
}

// 성격 표 (정렬 없음)
export function NatureTable({ natures, empty, className }: NatureTableProps) {
  return (
    <div className={className}>
      <NatureTableFrame>
        <NatureTableHeader />
        <TableBody>
          {natures.length === 0 ? (
            <NatureTableEmpty>{empty}</NatureTableEmpty>
          ) : (
            <NatureTableRows
              rows={natures}
              getRowKey={(nature) => nature.identifier}
            />
          )}
        </TableBody>
      </NatureTableFrame>
    </div>
  );
}
