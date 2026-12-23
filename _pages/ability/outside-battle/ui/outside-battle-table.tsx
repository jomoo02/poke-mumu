import { cn } from '@/_shared/lib/cn';
import {
  renderCell,
  renderHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/_shared/ui/data-table-v2';

import type { OutsideBattleAbility } from '../config/outside-battle-sections';
import { OUTSIDE_BATTLE_COLUMNS } from './outside-battle-columns';

interface OutsideBattleTableProps {
  abilities: readonly OutsideBattleAbility[];
}

// 본문 줄: 선은 줄의 위쪽에 따로 그린다 (첫 줄의 선이 머리글 아래 선이 된다).
// border로 그리면 둥근 모서리를 따라 휘므로 before로 그리고, 글자 폭에 맞춘다 (inset-x-3 = 칸의 px-3)
const BODY_ROW_CLASS_NAME = cn(
  'rounded-lg border-b-0',
  'before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-border',
  // hover한 줄의 위 선(자기 선)과 아래 선(바로 다음 줄의 선)을 숨긴다
  'hover:before:hidden',
  '[@media(hover:hover)]:[:hover+&]:before:hidden',
  // 키보드 포커스 테두리는 링크가 덮는 줄 전체에 그린다. z-10: 다음 줄의 배경이 테두리 아래쪽을 덮지 않게 한다
  'has-[a:focus-visible]:z-10 has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50',
  // 테두리와 겹치는 위아래 선도 hover처럼 숨긴다
  'has-[a:focus-visible]:before:hidden',
  '[:has(a:focus-visible)+&]:before:hidden',
);

/**
 * 특성 · 효과 2열 표. 표가 짧아 머리글을 고정하지 않는다 (static).
 * -mx-3: 글자는 섹션 제목과 같은 위치에서 시작하고, hover 배경만 좌우로 12px 나온다 (칸의 px-3과 같은 값)
 */
export function OutsideBattleTable({ abilities }: OutsideBattleTableProps) {
  return (
    <Table columns={OUTSIDE_BATTLE_COLUMNS} className="-mx-3 w-auto">
      <TableHeader className="static">
        <TableRow className="border-b-0 in-data-[slot=table-header]:h-9">
          {OUTSIDE_BATTLE_COLUMNS.map((column) => (
            <TableHead key={column.id} className="px-3 text-foreground/70">
              {renderHeader(column)}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {abilities.map((ability) => (
          <TableRow key={ability.identifier} className={BODY_ROW_CLASS_NAME}>
            {OUTSIDE_BATTLE_COLUMNS.map((column) => (
              <TableCell key={column.id} className="h-full px-3">
                {renderCell(column, ability)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
