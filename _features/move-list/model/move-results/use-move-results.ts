import { useDeferredValue, useMemo } from 'react';

import type { ListMove } from '../move';
import { useFilterParam } from '../filter';
import { useNewMoveParam } from '../new-move';
import { filterMovesByKeyword } from '../search';
import { useKeywordParam } from '@/_shared/lib/list-url-state';
import { useSortParam } from '../sort';
import { usePageParam } from '@/_shared/lib/list-url-state';
import { computeMoveResults, type MoveConditions } from './move-results';

/**
 * 지금 URL 조건의 결과: 검색 → 필터 → 이 게임에서 처음 등장 → 정렬 → 현재 페이지.
 * newMoveIds: 그 게임에서 처음 나온 기술 (게임별 목록만. 없으면 토글이 거르지 않는다).
 * 조건은 useDeferredValue로 늦춰 받는다. 검색어를 칠 때 입력창은 바로 바뀌고,
 * 목록은 뒤에서 다시 그려 다음 키 입력이 오면 버리고 새로 그린다
 */
export function useMoveResults(
  moves: readonly ListMove[],
  newMoveIds?: ReadonlySet<number>,
) {
  const { keyword } = useKeywordParam();
  const { filter } = useFilterParam();
  const { newOnly } = useNewMoveParam();
  const { sortState } = useSortParam();
  const { page } = usePageParam();

  // 검색어와 함께 page도 바뀌므로(1페이지로) 조건을 한 묶음으로 늦춘다
  const conditions = useMemo<MoveConditions>(
    () => ({ keyword, filter, newOnly, sortState, page }),
    [keyword, filter, newOnly, sortState, page],
  );

  const deferred = useDeferredValue(conditions);

  // 검색은 검색어가 바뀔 때만 한 번 (정렬·페이지·필터만 바뀌면 그대로 쓴다)
  const searched = useMemo(
    () => filterMovesByKeyword(moves, deferred.keyword),
    [moves, deferred.keyword],
  );

  return useMemo(
    () => computeMoveResults(searched, deferred, newMoveIds),
    [searched, deferred, newMoveIds],
  );
}
