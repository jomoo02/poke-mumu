import type { ListMove } from '../move';
import {
  MOVE_FILTER_RULES,
  mapFilterGroups,
  type MoveFilterGroup,
} from './filter-option';
import { filterMoves, type MoveFilterValues } from './filter-moves';

// 필터 선택지별 결과 수: 그룹 → 값 → 기술 수 (없는 값은 0)
type MoveFilterCounts = Record<MoveFilterGroup, Record<string, number>>;

// 선택지 옆 숫자. 그 값을 고르면(그룹 안은 그 값 하나만) 나올 기술 수:
// 다른 그룹의 필터는 걸고, 자기 그룹의 필터는 뺀다
// (그룹 안은 OR라 자기 그룹까지 걸면 고르지 않은 값이 모두 0이 된다).
// 검색은 모른다: 검색어를 반영하려면 검색한 목록을 넘긴다 (useMoveResults)
const countFilterOptions = (
  moves: readonly ListMove[],
  filter: MoveFilterValues,
): MoveFilterCounts =>
  mapFilterGroups((group) => {
    const others = filterMoves(moves, { ...filter, [group]: [] });
    const counts: Record<string, number> = {};

    for (const move of others) {
      for (const value of MOVE_FILTER_RULES[group].getMoveValues(move)) {
        counts[value] = (counts[value] ?? 0) + 1;
      }
    }

    return counts;
  });

export type { MoveFilterCounts };

export { countFilterOptions };
