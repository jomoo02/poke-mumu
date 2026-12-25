import { NATURE_DATA } from './nature.data';
import type { Nature, NatureStat } from './nature.type';

const NATURE_STATS: readonly NatureStat[] = [
  'attack',
  'defense',
  'specialAttack',
  'specialDefense',
  'speed',
];

const NATURE_STAT_LABELS: Record<NatureStat, string> = {
  attack: '공격',
  defense: '방어',
  specialAttack: '특수공격',
  specialDefense: '특수방어',
  speed: '스피드',
};

// 능력치 화면 순서. 격자의 행·열과 표의 줄이 이 순서를 따른다
const getNatureStats = (): readonly NatureStat[] => NATURE_STATS;

// 능력치 화면 이름
const getNatureStatLabel = (stat: NatureStat): string =>
  NATURE_STAT_LABELS[stat];

// 성격 25개를 표의 줄 순서로 (무보정은 맨 뒤)
const getNatures = (): readonly Nature[] => NATURE_DATA;

// 한 능력치를 올리는 성격 5개를 내리는 능력치 순으로 (격자의 한 줄).
// 표의 줄 순서는 무보정이 맨 뒤라 거르기만 하면 순서가 격자와 다르다
const getNaturesByIncrease = (increase: NatureStat): readonly Nature[] =>
  NATURE_STATS.flatMap((decrease) =>
    NATURE_DATA.filter(
      (nature) => nature.increase === increase && nature.decrease === decrease,
    ),
  );

// 무보정: 게임 안에서 같은 능력치를 올리고 내려 상쇄된다 (노력 · 온순 · 수줍음 · 변덕 · 성실)
const isNeutralNature = ({ increase, decrease }: Nature): boolean =>
  increase === decrease;

export {
  getNatures,
  getNaturesByIncrease,
  getNatureStatLabel,
  getNatureStats,
  isNeutralNature,
};
