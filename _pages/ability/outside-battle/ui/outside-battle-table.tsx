import { cn } from '@/_shared/lib/cn';
import {
  defineTable,
  TableBody,
  type TableColumn,
} from '@/_shared/ui/data-table';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';

import type { OutsideBattleAbility } from '../config/outside-battle-sections';

const CELL_CLASS_NAME = cn('px-3');

const COLUMNS: readonly TableColumn<OutsideBattleAbility, never>[] = [
  {
    id: 'name',
    header: '특성',
    // 가장 긴 이름(타오르는불꽃·마그마의무장, 약 79px) + 좌우 여백 24px 아래로는 줄지 않는다
    width: 'minmax(6.5rem,1fr)',
    // 이름 링크가 줄 전체를 덮는다
    cell: (ability) => (
      <IntentPrefetchLink
        href={`/ability/${ability.identifier}`}
        className={cn(
          'font-medium whitespace-nowrap outline-none',
          'focus-visible:rounded-xs focus-visible:ring-[3px] focus-visible:ring-ring/50',
          'after:absolute after:inset-0',
        )}
      >
        {ability.name}
      </IntentPrefetchLink>
    ),
    headClassName: CELL_CLASS_NAME,
    cellClassName: CELL_CLASS_NAME,
  },
  {
    id: 'effect',
    header: '효과',
    width: 'minmax(0,3fr)',
    cell: (ability) => (
      <p className="py-0.5 leading-snug text-pretty break-keep">
        {ability.effect}
      </p>
    ),
    headClassName: CELL_CLASS_NAME,
    cellClassName: CELL_CLASS_NAME,
  },
];

// 3rem: 좁은 화면에서 효과가 두 줄이 되어도 들어가는 높이. 세 줄(320px의 눈숨기)이면 줄이 늘어난다 (아래 h-auto)
const { Table, TableHeader, TableRows } = defineTable(COLUMNS, {
  rowHeight: '3rem',
});

const getRowKey = (ability: OutsideBattleAbility) => ability.identifier;

// 특성 · 효과 2열 표. 표가 짧아 머리글을 고정하지 않는다.
// -mx-3: 글자는 제목과 줄을 맞추고 hover 배경만 양옆으로 넘친다
export function OutsideBattleTable({
  abilities,
}: {
  abilities: readonly OutsideBattleAbility[];
}) {
  return (
    <Table
      className={cn(
        '-mx-3 w-auto [&_[data-slot=table-header]]:static',
        '[&_[data-slot=table-row]]:h-auto [&_[data-slot=table-row]]:min-h-(--table-row-height)',
      )}
    >
      <TableHeader />
      <TableBody>
        <TableRows rows={abilities} getRowKey={getRowKey} />
      </TableBody>
    </Table>
  );
}
