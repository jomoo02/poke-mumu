import { cn } from '@/_shared/lib/cn';
import { IntentPrefetchLink } from '@/_shared/ui/intent-prefetch-link';
import { Skeleton, SkeletonLine } from '@/_shared/ui/skeleton';
import { defineTable, type TableColumn } from '@/_shared/ui/data-table';
import {
  PokeSprite,
  formatDexNumber,
  getPokeHref,
  getPokeName,
  getPokeTypes,
} from '@/_entities/poke';
import { TypeIcon } from '@/_entities/type';

import {
  STAT_KEYS,
  STAT_LABEL,
  type BaseStatsPoke,
  type StatKey,
} from '../model/poke';
import type { SortKey } from '../model/sort';

type PokedexTableColumn = TableColumn<BaseStatsPoke, SortKey>;

// 능력치 열 최소 너비 (rem). 글자·여백·삼각형이 rem이라 브라우저 글자 크기를 키우면 함께 넓어진다
// (px로 두면 큰 글자에서 머리글 정렬 버튼이 셀 밖으로 나간다). 16px 기준 값은 주석
const STAT_MIN_WIDTH: Record<StatKey, number> = {
  total: 4.5, // 72px
  hp: 4, // 64px
  attack: 4.5, // 72px
  defense: 4.5, // 72px
  specialAttack: 6.25, // 100px
  specialDefense: 6.25, // 100px
  speed: 5.25, // 84px
};

// 능력치 칸: 오른쪽 정렬, 정렬 가능. 총합만 굵게
const statColumn = (key: StatKey): PokedexTableColumn => ({
  id: key,
  header: STAT_LABEL[key],
  width: `minmax(${STAT_MIN_WIDTH[key]}rem,0.75fr)`,
  align: 'right',
  sortKey: key,
  cell: (poke) => (
    <span className={cn('tabular-nums', key === 'total' && 'font-medium')}>
      {poke.stats[key]}
    </span>
  ),
  skeleton: <SkeletonLine className="w-7" />,
});

/**
 * 전국도감 종족값 표의 열 (배열 순서 = 화면 순서): 도감번호 · 이름 · 타입 · 능력치 7개.
 * 모듈 상수로 둔다: TableRow의 memo가 같은 참조일 때만 다시 그리지 않으므로.
 * 줄 높이는 표 기본(72px): 50px 스프라이트가 들어간다
 */
const POKEDEX_TABLE_COLUMNS: readonly PokedexTableColumn[] = [
  {
    id: 'dexNumber',
    header: '도감번호',
    width: 'minmax(9rem,1fr)', // 144px
    sortKey: 'dexNumber',
    cell: (poke) => (
      <>
        <PokeSprite poke={poke} alt="" className="size-12.5" />
        <div className="flex-1 text-center tabular-nums">
          {formatDexNumber(poke.dexNumber)}
        </div>
      </>
    ),
    cellClassName: cn('flex items-center gap-x-3.5'),
    skeleton: (
      <>
        <Skeleton className="size-12.5 shrink-0 rounded-xl" />
        <div className="flex flex-1 justify-center">
          <SkeletonLine className="w-10" />
        </div>
      </>
    ),
  },
  {
    id: 'name',
    header: '이름',
    width: 'minmax(7.5rem,2fr)', // 120px
    sortKey: 'name',
    // 이름 링크가 줄 전체를 덮는다 (after:absolute inset-0). 상세 내용은 고를 뜻(hover·focus·touch)을 보일 때만 미리 받는다
    cell: (poke) => (
      <IntentPrefetchLink
        href={getPokeHref(poke)}
        className={cn(
          'block min-w-0 truncate font-medium outline-none',
          'focus-visible:rounded-xs focus-visible:ring-[3px] focus-visible:ring-ring/50',
          'after:absolute after:inset-0',
        )}
      >
        {getPokeName(poke)}
      </IntentPrefetchLink>
    ),
    skeleton: <SkeletonLine className="w-24" />,
  },
  {
    id: 'type',
    header: '타입',
    width: 'minmax(5.5rem,1fr)', // 88px
    // 접근 이름은 아이콘의 alt
    cell: (poke) => (
      <div className="grid grid-cols-2 gap-1">
        {getPokeTypes(poke).map((type) => (
          <TypeIcon key={type.identifier} type={type} />
        ))}
      </div>
    ),
    cellClassName: cn('flex'),
    skeleton: (
      <div className="flex gap-1">
        <Skeleton className="size-7 rounded-sm" />
        <Skeleton className="size-7 rounded-sm" />
      </div>
    ),
  },
  ...STAT_KEYS.map(statColumn),
];

// 표 부품 (열이 묶여 있다). 표·스켈레톤이 같은 열을 쓴다
export const {
  Table: PokedexTable,
  TableHeader: PokedexTableHeader,
  TableRows: PokedexTableRows,
  TableEmpty: PokedexTableEmpty,
  TableSkeleton: PokedexTableSkeleton,
  TableHeaderSkeleton: PokedexTableHeaderSkeleton,
  TableRowsSkeleton: PokedexTableRowsSkeleton,
} = defineTable(POKEDEX_TABLE_COLUMNS);
