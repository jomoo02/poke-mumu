'use client';

import { useRef } from 'react';

import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  useReloadScrollRestoration,
  useScrollToResultsTop,
} from '@/_shared/lib/list-scroll';
import { Table } from '@/_shared/ui/data-table';
import { ListResultEmpty } from '@/_shared/ui/list-result-empty';
import {
  ListToolbar,
  ListToolbarCount,
  ListToolbarDivider,
  ListToolbarSearch,
  ListToolbarSummary,
} from '@/_shared/ui/list-toolbar';
import { SortPanel } from '@/_shared/ui/sort-menu';
import { PaginationNav } from '@/_shared/ui/pagination';
import ScrollToTopButton from '@/_shared/ui/scroll-to-top-button';

import type { ListAbility } from '../model/ability';
import { useAbilityResults } from '../model/ability-results';
import {
  SORT_OPTIONS,
  getOrderOptions,
  getSortLabel,
  useSortParam,
} from '../model/sort';
import AbilityList from './ability-list';
import { ABILITY_TABLE_COLUMNS } from './ability-table-columns';

const getAbilityKey = (ability: ListAbility) => ability.identifier;

interface PageViewProps {
  abilities: ListAbility[];
}

export default function PageView({ abilities }: PageViewProps) {
  const { sortState, toggleSort, selectKey, selectOrder } = useSortParam();
  const { keyword, setKeyword } = useKeywordParam();

  const { pageAbilities, page, totalPages, totalCount } =
    useAbilityResults(abilities);

  useReloadScrollRestoration();

  // 조건·페이지가 바뀌면 결과 위로 올린다
  const sectionRef = useRef<HTMLElement>(null);

  useScrollToResultsTop(pageAbilities, sectionRef);

  const sortLabel = getSortLabel(sortState);

  return (
    <>
      <ScrollToTopButton />
      <div className="flex flex-col">
        <section
          ref={sectionRef}
          // 툴바 → 콘텐츠(카드·표) 12px · md 이상 24px (기술 목록과 같다)
          className="flex flex-col w-full scroll-mt-(--header-height) gap-y-3 md:gap-y-6"
        >
          {/* 검색 / 개수 · 정렬 (필터 없음) */}
          <ListToolbar>
            <ListToolbarSearch
              value={keyword}
              onCommit={setKeyword}
              placeholder={'특성 이\u200B름으로 검색'}
              label="특성 검색"
            />
            <ListToolbarSummary>
              <ListToolbarCount
                subject="특성"
                value={`${totalCount.toLocaleString('ko-KR')}개`}
                srSuffix={sortLabel}
              />
              <ListToolbarDivider />
              <SortPanel
                sortState={sortState}
                options={SORT_OPTIONS}
                getOrderOptions={getOrderOptions}
                sortLabel={sortLabel}
                onSelectKey={selectKey}
                onSelectOrder={selectOrder}
              />
            </ListToolbarSummary>
          </ListToolbar>

          {/* 결과가 없으면 목록은 안내로 바꾸고, 표는 머리글을 남긴 채 본문에 안내를 보인다 */}
          <div className="lg:hidden">
            {totalCount === 0 ? (
              <ListResultEmpty subject="특성" />
            ) : (
              <AbilityList abilities={pageAbilities} />
            )}
          </div>
          <div className="hidden lg:block">
            <Table
              columns={ABILITY_TABLE_COLUMNS}
              rows={pageAbilities}
              getRowKey={getAbilityKey}
              sortState={sortState}
              onSort={toggleSort}
              empty={<ListResultEmpty subject="특성" />}
            />
          </div>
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
