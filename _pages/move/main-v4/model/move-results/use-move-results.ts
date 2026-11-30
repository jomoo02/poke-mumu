import { useDeferredValue, useMemo } from 'react';

import type { ListMove } from '../move';
import { countFilterOptions, useFilterParam } from '../filter';
import { filterMovesByKeyword, useKeywordParam } from '../search';
import { useSortParam } from '../sort';
import { usePageParam } from '../url-state';
import { computeMoveResults, type MoveConditions } from './move-results';

/**
 * 지금 URL 조건의 결과: 검색 → 필터 → 정렬 → 현재 페이지, 그리고 필터 선택지 옆 숫자.
 * 조건은 useDeferredValue로 늦춰 받는다. 검색어를 칠 때 입력창은 바로 바뀌고,
 * 목록은 뒤에서 다시 그려 다음 키 입력이 오면 버리고 새로 그린다
 */
export function useMoveResults(moves: readonly ListMove[]) {
  const { keyword } = useKeywordParam();
  const { filter } = useFilterParam();
  const { sortState } = useSortParam();
  const { page } = usePageParam();

  // 검색어와 함께 page도 바뀌므로(1페이지로) 조건을 한 묶음으로 늦춘다
  const conditions = useMemo<MoveConditions>(
    () => ({ keyword, filter, sortState, page }),
    [keyword, filter, sortState, page],
  );

  const deferred = useDeferredValue(conditions);

  // 검색은 검색어가 바뀔 때만 한 번 (정렬·페이지·필터만 바뀌면 그대로 쓴다)
  const searched = useMemo(
    () => filterMovesByKeyword(moves, deferred.keyword),
    [moves, deferred.keyword],
  );

  const results = useMemo(
    () => computeMoveResults(searched, deferred),
    [searched, deferred],
  );

  // 필터 선택지 옆 숫자 (정렬·페이지와 상관없어 검색 결과·필터가 바뀔 때만 센다)
  const filterCounts = useMemo(
    () => countFilterOptions(searched, deferred.filter),
    [searched, deferred.filter],
  );

  return { ...results, filterCounts };
}
