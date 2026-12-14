import { useListQueryStates } from '@/_shared/lib/list-url-state';

import { championsSearchParams } from './champions-search-params';

/**
 * 챔피언스에서 처음 등장 토글 (?champions=true). 바꾸면 1페이지로 (useListQueryStates).
 * - toggleChampions: 켜고 끈다 (툴바 버튼 · 통합 필터 선택지 · 칩 ✕)
 * - clearChampions: 끈다 (통합 필터·빈 결과의 초기화). 꺼진 값(null)은 URL에서 지운다
 */
export function useChampionsParam() {
  const [{ champions }, write] = useListQueryStates(championsSearchParams);

  return {
    championsOnly: champions,
    toggleChampions: () =>
      write((prev) => ({ champions: prev.champions ? null : true })),
    clearChampions: () => {
      if (champions) {
        write({ champions: null });
      }
    },
  };
}
