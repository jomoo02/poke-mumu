import { cn } from '@/_shared/lib/cn';
import {
  createColumnHelper,
  renderCell,
  renderHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/_shared/ui/data-table-v2';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';

import type { OutsideBattleAbility } from '../model/outside-battle-ability';

interface OutsideBattleTableProps {
  // 표의 이름이 될 섹션 제목(h2)의 id. 표가 여러 개라 화면 낭독기에서 서로 구분한다
  'aria-labelledby': string;
  abilities: readonly OutsideBattleAbility[];
}

const columnHelper = createColumnHelper<OutsideBattleAbility>();

const columns = columnHelper.columns([
  columnHelper.accessor('name', {
    header: '특성',
    // 8rem: 가장 긴 이름(타오르는불꽃·마그마의무장, 약 79px) + 좌우 여백 24px 아래로는 줄지 않는다
    width: 'minmax(8rem,1fr)',
    // -m-0.5 p-0.5: 포커스 테두리가 글자에 붙지 않게 2px 띄운다. 글자 위치는 그대로다
    // after:inset-0: 누르는 영역은 이름 칸 전체다 (칸의 relative가 기준이고, 칸은 줄 높이만큼 늘어난다)
    cell: ({ row, getValue }) => (
      <IntentPrefetchLink
        href={`/ability/${row.original.identifier}`}
        className={cn(
          'inline-block font-medium whitespace-nowrap p-0.5 -m-0.5 text-link after:absolute after:inset-0',
          'outline-none hover:underline decoration-1 hover:underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring/50',
        )}
      >
        {getValue()}
      </IntentPrefetchLink>
    ),
  }),
  columnHelper.accessor('effect', {
    header: '효과',
    width: 'minmax(0,3fr)',
    cell: ({ getValue }) => getValue(),
  }),
]);

// 본문 줄: hover하면 배경이 둥글어지고, 그 줄의 위아래 선이 배경색이 되어 1px 틈으로 보인다.
// 모서리는 hover할 때만 둥글게 한다 (평상시에도 둥글면 선의 양끝이 휜다). 배경은 공용 줄의 bg-muted/70을 그대로 쓴다
const BODY_ROW_CLASS_NAME = cn(
  '[@media(hover:hover)]:hover:rounded-md',
  // 아래 선은 자기 선, 위 선은 바로 앞줄의 선이다
  '[@media(hover:hover)]:hover:border-background [@media(hover:hover)]:has-[+:hover]:border-background',
);

// 특성 · 효과 표. 링크는 특성 이름에만 있고, 줄의 hover 배경은 줄을 따라 읽기 위한 것이다
export function OutsideBattleTable({
  'aria-labelledby': ariaLabelledby,
  abilities,
}: OutsideBattleTableProps) {
  return (
    <Table columns={columns} aria-labelledby={ariaLabelledby}>
      <TableHeader className="static">
        {/* 아래 선은 배경색이라 평상시에는 보이지 않고, 첫 줄을 hover하면 머리글과의 틈이 된다 */}
        <TableRow className="rounded-md border-background bg-muted/70 in-data-[slot=table-header]:h-10">
          {columns.map((column) => (
            <TableHead key={column.id} className="px-3 text-foreground/70">
              {renderHeader(column)}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {abilities.map((ability) => (
          <TableRow key={ability.identifier} className={BODY_ROW_CLASS_NAME}>
            {columns.map((column) => (
              <TableCell
                key={column.id}
                className="relative flex items-center self-stretch p-3 leading-snug text-pretty break-keep"
              >
                {renderCell(column, ability)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
