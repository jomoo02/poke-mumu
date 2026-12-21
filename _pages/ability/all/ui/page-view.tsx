'use client';

import { useRef } from 'react';

import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  useReloadScrollRestoration,
  useScrollToResultsTop,
} from '@/_shared/lib/list-scroll';
import {
  ListResultEmpty,
  ListResultEmptyDescription,
  ListResultEmptyIcon,
  ListResultEmptyReset,
  ListResultEmptyTitle,
} from '@/_shared/ui/list-result-empty';
import {
  ListToolbar,
  ListToolbarCount,
  ListToolbarSearch,
} from '@/_shared/ui/list-toolbar';
import { PaginationNav } from '@/_shared/ui/pagination';
import ScrollToTopButton from '@/_shared/ui/scroll-to-top-button';

import type { ListAbility } from '../model/ability';
import { useAbilityResults } from '../model/ability-results';
import AbilityList from './ability-list';
import { ABILITY_SEARCH_CLASS_NAME } from './ability-search-layout';

interface PageViewProps {
  abilities: ListAbility[];
}

// 검색 (?search=, 한국어 이름만: 목록에 보이는 언어로만 찾는다) + 이름순 카드 목록 + 페이지. 정렬·필터 없음
export default function PageView({ abilities }: PageViewProps) {
  const { keyword, setKeyword, clearKeyword } = useKeywordParam();

  const { pageAbilities, page, totalPages, totalCount } =
    useAbilityResults(abilities);

  useReloadScrollRestoration();

  // 검색어·페이지가 바뀌면 결과 위로 올린다 (빈 결과 초기화 뒤 포커스를 찾는 범위이기도 하다)
  const sectionRef = useRef<HTMLElement>(null);

  useScrollToResultsTop(pageAbilities, sectionRef);

  return (
    <>
      <ScrollToTopButton />
      <section
        ref={sectionRef}
        // 툴바 → 카드 24px
        className="flex flex-col w-full scroll-mt-(--header-height) gap-y-6"
      >
        <ListToolbar className="justify-between">
          <ListToolbarSearch
            value={keyword}
            onCommit={setKeyword}
            placeholder={'특성 이\u200B름으로 검색'}
            label="특성 검색"
            className={ABILITY_SEARCH_CLASS_NAME}
          />
          {/* 결과 수 알림 (화면에 보이지 않음): 검색은 입력 즉시 반영되어 포커스가 검색창에 남으므로, 바뀐 결과 수를 읽어 준다 */}
          <ListToolbarCount
            subject="특성"
            value={`${totalCount.toLocaleString('ko-KR')}개`}
          />
        </ListToolbar>
        {totalCount === 0 ? (
          <ListResultEmpty>
            <ListResultEmptyIcon />
            <ListResultEmptyTitle>검색 결과가 없어요</ListResultEmptyTitle>
            <ListResultEmptyDescription>
              이름에 맞는 특성을 찾지 못했어요
            </ListResultEmptyDescription>
            <ListResultEmptyReset
              onReset={clearKeyword}
              focusRootRef={sectionRef}
            />
          </ListResultEmpty>
        ) : (
          <>
            <AbilityList abilities={pageAbilities} />
            <PaginationNav
              page={page}
              totalPages={totalPages}
              className="mt-3"
            />
          </>
        )}
      </section>
    </>
  );
}
