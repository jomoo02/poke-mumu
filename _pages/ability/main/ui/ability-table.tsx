import { cn } from '@/_shared/lib/cn';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';
import { SkeletonLine } from '@/_shared/ui/skeleton';
import { defineTable, type TableColumn } from '@/_shared/ui/data-table';
import { getAbilityAppeared, getAbilityHref } from '@/_entities/ability';

import type { ListAbility } from '../model/ability';
import type { SortKey } from '../model/sort';

type AbilityTableColumn = TableColumn<ListAbility, SortKey>;

/**
 * 특성 표의 열 (배열 순서 = 화면 순서): 이름 · 설명 · 등장.
 * 모듈 상수로 둔다: TableRow의 memo가 같은 참조일 때만 다시 그리지 않으므로
 */
const ABILITY_TABLE_COLUMNS: readonly AbilityTableColumn[] = [
  {
    id: 'name',
    header: '이름',
    width: 'minmax(9rem,1.75fr)',
    sortKey: 'name',
    // 이름 링크가 줄 전체를 덮는다 (after:absolute inset-0). 상세 내용은 고를 뜻(hover·focus·touch)을 보일 때만 미리 받는다
    cell: (ability) => (
      <IntentPrefetchLink
        href={getAbilityHref(ability)}
        className={cn(
          'block min-w-0 truncate font-medium outline-none',
          'focus-visible:rounded-xs focus-visible:ring-[3px] focus-visible:ring-ring/50',
          'after:absolute after:inset-0',
        )}
      >
        {ability.nameKo}
      </IntentPrefetchLink>
    ),
    skeleton: <SkeletonLine className="w-24" />,
  },
  {
    id: 'description',
    header: '설명',
    width: 'minmax(0,5fr)',
    // 두 줄까지 (줄 높이 72px 안에 들어간다)
    cell: (ability) => (
      <p className="line-clamp-2 break-keep">{ability.flavorText}</p>
    ),
    skeleton: <SkeletonLine className="w-4/5" />,
  },
  {
    id: 'appearance',
    header: '등장',
    // 가장 긴 값 '챔피언스' + px-4에 맞춘 폭
    width: '6rem',
    sortKey: 'appearance',
    cell: getAbilityAppeared,
    cellClassName: cn('whitespace-nowrap'),
    skeleton: <SkeletonLine className="w-10" />,
  },
];

// 표 부품 (열이 묶여 있다). 표·스켈레톤이 같은 열을 쓴다
export const {
  Table: AbilityTable,
  TableHeader: AbilityTableHeader,
  TableRows: AbilityTableRows,
  TableEmpty: AbilityTableEmpty,
  TableSkeleton: AbilityTableSkeleton,
  TableHeaderSkeleton: AbilityTableHeaderSkeleton,
  TableRowsSkeleton: AbilityTableRowsSkeleton,
} = defineTable(ABILITY_TABLE_COLUMNS);
