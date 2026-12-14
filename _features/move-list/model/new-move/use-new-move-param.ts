import { useListQueryStates } from '@/_shared/lib/list-url-state';

import { newMoveSearchParams } from './new-move-search-params';

/**
 * 이 게임에서 처음 등장 토글 (?new=true). 바꾸면 1페이지로 (useListQueryStates).
 * - toggleNewMoves: 켜고 끈다 (툴바 버튼 · 통합 필터 선택지 · 칩 ✕)
 * - clearNewMoves: 끈다 (통합 필터·칩·빈 결과의 초기화). 꺼진 값(null)은 URL에서 지운다
 */
export function useNewMoveParam() {
  const [values, write] = useListQueryStates(newMoveSearchParams);

  return {
    newOnly: values.new,
    toggleNewMoves: () => write((prev) => ({ new: prev.new ? null : true })),
    clearNewMoves: () => {
      if (values.new) {
        write({ new: null });
      }
    },
  };
}
