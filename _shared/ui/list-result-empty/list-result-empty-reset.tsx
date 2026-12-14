'use client';

import type { RefObject } from 'react';

import { Button } from '@/_shared/ui/button';
import { focusVisibleFilterTrigger } from '@/_shared/ui/filter';
import { focusListSearchInput } from '@/_shared/ui/list-toolbar';

interface ListResultEmptyResetProps {
  // 검색어·필터를 지운다 (정렬은 둔다). 같은 틱의 여러 쓰기는 nuqs가 URL 갱신 한 번으로 합친다
  onReset: () => void;
  // 초기화 뒤 포커스를 돌려줄 툴바가 들어 있는 영역 (그 목록의 [⚙], 없으면 검색창)
  focusRootRef: RefObject<HTMLElement | null>;
}

/**
 * 초기화 버튼. 누르면 결과가 생겨 이 안내가 사라지므로
 * 포커스를 범위 안의 지금 보이는 필터 트리거로 옮긴다 (필터가 없는 목록은 검색창으로)
 */
export function ListResultEmptyReset({
  onReset,
  focusRootRef,
}: ListResultEmptyResetProps) {
  return (
    <Button
      data-slot="list-result-empty-reset"
      variant="ghost"
      onClick={() => {
        onReset();

        const root = focusRootRef.current;

        if (root && !focusVisibleFilterTrigger(root)) {
          focusListSearchInput(root);
        }
      }}
      className="mt-3 cursor-pointer font-semibold text-primary hover:bg-transparent hover:text-primary hover:opacity-70 hover:dark:bg-transparent"
    >
      초기화
    </Button>
  );
}
