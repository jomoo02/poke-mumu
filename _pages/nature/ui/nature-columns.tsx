import { createColumnHelper } from '@/_shared/ui/data-table-v2';

import type { Nature } from '../config/nature';
import { NatureStatChange } from './nature-stat-change';

const columnHelper = createColumnHelper<Nature>();

// 상승·하락 열은 두 표가 함께 쓴다. 가장 긴 글자(특수공격 ⇊, 약 72px)가 옆 열과 16px 떨어지는 폭 아래로는 줄지 않는다
// (좌우 여백 24px을 다 채우는 6rem으로 하면 360px에서 이름 열이 좁아 영어 · 일본어가 꺾인다).
// min-content는 쓰지 않는다: 줄마다 grid가 따로라 줄마다 열 폭이 달라져 어긋난다
const STAT_COLUMN_WIDTH = 'minmax(5.5rem,1fr)';

const STAT_COLUMNS = columnHelper.columns([
  columnHelper.accessor('up', {
    header: '상승',
    width: STAT_COLUMN_WIDTH,
    cell: ({ getValue }) => (
      <NatureStatChange stat={getValue()} direction="up" />
    ),
  }),
  columnHelper.accessor('down', {
    header: '하락',
    width: STAT_COLUMN_WIDTH,
    cell: ({ getValue }) => (
      <NatureStatChange stat={getValue()} direction="down" />
    ),
  }),
]);

// lg 이상 5열: 성격 · 영어 · 일본어 · 상승 · 하락. 너비를 적지 않은 열은 똑같이 나눈다
export const NATURE_COLUMNS = columnHelper.columns([
  columnHelper.accessor('ko', {
    header: '성격',
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
  }),
  columnHelper.accessor('en', {
    header: '영어',
    cell: ({ getValue }) => getValue(),
  }),
  columnHelper.accessor('ja', {
    header: '일본어',
    cell: ({ getValue }) => getValue(),
  }),
  ...STAT_COLUMNS,
]);

// lg 미만 3열: 성격(이름 / 영어 · 일본어) · 상승 · 하락. 아주 좁으면(320px) 이름 열이 줄어 영어 · 일본어가 두 줄이 된다
export const NATURE_COMPACT_COLUMNS = columnHelper.columns([
  columnHelper.accessor('ko', {
    header: '성격',
    width: 'minmax(0,2fr)',
    cell: ({ row, getValue }) => (
      <div className="flex flex-col gap-0.5">
        <span className="font-medium break-keep">{getValue()}</span>
        <span className="text-sm break-keep text-foreground/70 font-medium">
          {`${row.original.en} · ${row.original.ja}`}
        </span>
      </div>
    ),
  }),
  ...STAT_COLUMNS,
]);
