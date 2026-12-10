'use client';

import { useRef } from 'react';

import { PaginationNav } from '@/_shared/ui/pagination';
import ScrollToTopButton from '@/_shared/ui/scroll-to-top-button';

import { useReloadScrollRestoration } from '../lib/use-reload-scroll-restoration';
import { useScrollToResultsTop } from '../lib/use-scroll-to-results-top';
import type { ListMove } from '../model/move';
import { useMoveResults } from '../model/move-results';
import { useSortParam } from '../model/sort';
import MoveResultView from './move-result-view';
import { Toolbar } from './toolbar';

interface MoveListViewProps {
  moves: ListMove[];
  // 표의 설명 열 (기본: 보임)
  showDescription?: boolean;
}

// 기술 목록: 검색·필터·정렬 툴바 + 결과(카드·표) + 페이지 이동. 조건은 URL 쿼리에 둔다
export default function MoveListView({
  moves,
  showDescription = true,
}: MoveListViewProps) {
  const { sortState, toggleSort, selectKey, selectOrder } = useSortParam();

  const { pageMoves, page, totalPages, totalCount } = useMoveResults(moves);

  useReloadScrollRestoration();

  // 조건·페이지가 바뀌면 결과 위로 올린다
  const sectionRef = useRef<HTMLElement>(null);

  useScrollToResultsTop(pageMoves, sectionRef);

  return (
    <>
      {/* 모바일에도 띄운다 (목록 끝 여백은 페이지 쪽 pb-20) */}
      <ScrollToTopButton className="flex" />
      <div className="flex flex-col gap-y-2">
        <section
          ref={sectionRef}
          // 툴바 → 콘텐츠(카드·표) 16px
          className="flex flex-col w-full scroll-mt-(--header-height) gap-y-3 md:gap-y-6"
        >
          {/* 검색 / 버튼 줄(전체 · 그룹 · 정렬) / 고른 칩 */}
          <Toolbar
            resultCount={totalCount}
            sort={{
              sortState,
              onSelectKey: selectKey,
              onSelectOrder: selectOrder,
            }}
          />

          {/* 결과: lg 미만 카드 / lg 이상 표 (빈 결과 안내 포함) */}
          <MoveResultView
            moves={pageMoves}
            sortState={sortState}
            onSort={toggleSort}
            showDescription={showDescription}
          />
          {/* 목록 아래: 페이지 이동 (결과 수는 툴바에만) */}
          {totalCount > 0 && (
            <PaginationNav
              page={page}
              totalPages={totalPages}
              className="mt-3"
            />
          )}
        </section>
      </div>
    </>
  );
}
