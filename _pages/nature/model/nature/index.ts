// 상수(NATURE_DATA 등)는 내보내지 않는다: UI는 함수로만 가져간다
export {
  getNatures,
  getNaturesByIncrease,
  getNatureStatLabel,
  getNatureStats,
  isNeutralNature,
} from './nature';
export type { Nature, NatureStat } from './nature.type';
