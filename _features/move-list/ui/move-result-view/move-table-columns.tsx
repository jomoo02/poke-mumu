import { cn } from '@/_shared/lib/cn';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';
import { Skeleton, SkeletonLine } from '@/_shared/ui/skeleton';
import { DamageClassIcon } from '@/_entities/damage-class';
import {
  MOVE_STAT_LABEL,
  formatMoveStat,
  getMoveHref,
  type MoveStatKey,
} from '@/_entities/move';
import { TypeIcon } from '@/_entities/type';

import type { ListMove } from '../../model/move';
import type { SortKey } from '../../model/sort';

import DamageClassEmpty from './damage-class-empty';
import type { TableColumn } from '@/_shared/ui/data-table';

type MoveTableColumn = TableColumn<ListMove, SortKey>;

// 아이콘 칸 (타입·분류): 28px 아이콘 / 로딩 중 같은 크기 사각형
const ICON_CELL_CLASS_NAME = cn('flex');

const ICON_SKELETON = <Skeleton className="size-7 rounded-sm" />;

// 수치 칸 (위력·명중·PP): 오른쪽 정렬, 정렬 가능. 이름·'-' 규칙은 move 엔티티
const statColumn = (key: MoveStatKey, width: string): MoveTableColumn => ({
  id: key,
  header: MOVE_STAT_LABEL[key],
  width,
  align: 'right',
  sortKey: key,
  cell: (move) => (
    <span className="tabular-nums">{formatMoveStat(move[key])}</span>
  ),
  skeleton: <SkeletonLine className="w-7" />,
});

/**
 * 기술 표의 열 (배열 순서 = 화면 순서): 이름 · 타입 · 분류 · 위력 · 명중 · PP · 설명.
 * 모듈 상수로 둔다: TableRow의 memo가 같은 참조일 때만 다시 그리지 않으므로
 */
export const MOVE_TABLE_COLUMNS: readonly MoveTableColumn[] = [
  {
    id: 'name',
    header: '이름',
    width: 'minmax(9rem,1.5fr)',
    sortKey: 'name',
    // 이름 링크가 줄 전체를 덮는다 (after:absolute inset-0). 상세 내용은 고를 뜻(hover·focus·touch)을 보일 때만 미리 받는다
    cell: (move) => (
      <IntentPrefetchLink
        href={getMoveHref(move)}
        className={cn(
          'block min-w-0 truncate font-medium outline-none',
          'focus-visible:rounded-xs focus-visible:ring-[3px] focus-visible:ring-ring/50',
          'after:absolute after:inset-0',
        )}
      >
        {move.nameKo}
      </IntentPrefetchLink>
    ),
    skeleton: <SkeletonLine className="w-24" />,
  },
  {
    id: 'type',
    header: '타입',
    width: 'minmax(4.5rem,0.6fr)',
    // 접근 이름은 아이콘의 alt
    cell: (move) => <TypeIcon type={move.type} />,
    cellClassName: ICON_CELL_CLASS_NAME,
    skeleton: ICON_SKELETON,
  },
  {
    id: 'damageClass',
    header: '분류',
    width: 'minmax(4.5rem,0.6fr)',
    cell: (move) =>
      move.damageClass ? (
        <DamageClassIcon damageClass={move.damageClass} />
      ) : (
        <DamageClassEmpty />
      ),
    cellClassName: ICON_CELL_CLASS_NAME,
    skeleton: ICON_SKELETON,
  },
  statColumn('power', 'minmax(5.5rem,0.75fr)'),
  statColumn('accuracy', 'minmax(5.5rem,0.75fr)'),
  statColumn('pp', 'minmax(5rem,0.65fr)'),
  {
    id: 'description',
    header: '설명',
    width: 'minmax(0,3.25fr)',
    // 두 줄을 넘으면 '…'로 자르고, 잘린 전체 문장은 마우스를 올리면 보인다
    cell: (move) => (
      <p title={move.description} className="line-clamp-2 break-keep">
        {move.description}
      </p>
    ),
    // 왼쪽 여백을 넓혀 오른쪽 정렬된 PP 숫자와 붙어 보이지 않게
    headClassName: cn('pl-8 pr-4'),
    cellClassName: cn('pl-8 pr-8'),
    skeleton: <SkeletonLine className="w-4/5" />,
  },
];

// 설명 열을 뺀 표 (게임별 기술 목록). 같은 이유로 모듈 상수
export const MOVE_TABLE_COLUMNS_WITHOUT_DESCRIPTION: readonly MoveTableColumn[] =
  MOVE_TABLE_COLUMNS.filter((column) => column.id !== 'description');

export const getMoveTableColumns = (
  showDescription: boolean,
): readonly MoveTableColumn[] =>
  showDescription ? MOVE_TABLE_COLUMNS : MOVE_TABLE_COLUMNS_WITHOUT_DESCRIPTION;
