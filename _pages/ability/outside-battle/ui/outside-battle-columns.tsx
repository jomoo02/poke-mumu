import { cn } from '@/_shared/lib/cn';
import { createColumnHelper } from '@/_shared/ui/data-table-v2';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';

import type { OutsideBattleAbility } from '../config/outside-battle-sections';

const columnHelper = createColumnHelper<OutsideBattleAbility>();

export const OUTSIDE_BATTLE_COLUMNS = columnHelper.columns([
  columnHelper.accessor('name', {
    header: '특성',
    // 가장 긴 이름(타오르는불꽃·마그마의무장, 약 79px) + 좌우 여백 24px 아래로는 줄지 않는다
    width: 'minmax(8rem,1fr)',
    // 이름 링크가 줄 전체를 덮는다. 포커스 테두리는 줄이 그린다 (outside-battle-table의 BODY_ROW_CLASS_NAME)
    cell: ({ row, getValue }) => (
      <IntentPrefetchLink
        href={`/ability/${row.original.identifier}`}
        className={cn(
          'font-medium whitespace-nowrap outline-none',
          'after:absolute after:inset-0',
        )}
      >
        {getValue()}
      </IntentPrefetchLink>
    ),
  }),
  columnHelper.accessor('effect', {
    header: '효과',
    width: 'minmax(0,3fr)',
    cell: ({ getValue }) => (
      <p className="leading-snug text-pretty break-keep">{getValue()}</p>
    ),
  }),
]);
