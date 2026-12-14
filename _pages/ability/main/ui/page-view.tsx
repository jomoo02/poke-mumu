'use client';

import { useRef } from 'react';

import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  useReloadScrollRestoration,
  useScrollToResultsTop,
} from '@/_shared/lib/list-scroll';
import {
  Table,
  TableBody,
  TableEmpty,
  TableHeader,
  TableRows,
} from '@/_shared/ui/data-table';
import {
  AllFilter,
  FilterChip,
  FilterChipList,
  FilterChips,
  FilterChipsClear,
  FilterChoice,
  FilterChoiceWrap,
  FilterSection,
  FilterToggleButton,
} from '@/_shared/ui/filter';
import {
  ListResultEmpty,
  ListResultEmptyDescription,
  ListResultEmptyIcon,
  ListResultEmptyReset,
  ListResultEmptyTitle,
} from '@/_shared/ui/list-result-empty';
import {
  ListToolbar,
  ListToolbarChips,
  ListToolbarCount,
  ListToolbarDivider,
  ListToolbarFilterGroups,
  ListToolbarFilters,
  ListToolbarSearch,
  ListToolbarSummary,
} from '@/_shared/ui/list-toolbar';
import { SortPanel } from '@/_shared/ui/sort-menu';
import { PaginationNav } from '@/_shared/ui/pagination';
import ScrollToTopButton from '@/_shared/ui/scroll-to-top-button';

import type { ListAbility } from '../model/ability';
import { useAbilityResults } from '../model/ability-results';
import { useChampionsParam } from '../model/champions';
import {
  SORT_OPTIONS,
  getOrderOptions,
  getSortLabel,
  useSortParam,
} from '../model/sort';
import AbilityList from './ability-list';
import { ABILITY_TABLE_COLUMNS } from './ability-table-columns';

const getAbilityKey = (ability: ListAbility) => ability.identifier;

// 토글 이름 (툴바 버튼 · 통합 필터 선택지 · 칩)
const CHAMPIONS_LABEL = '챔피언스에서 처음 등장';

interface PageViewProps {
  abilities: ListAbility[];
}

export default function PageView({ abilities }: PageViewProps) {
  const { sortState, toggleSort, selectKey, selectOrder } = useSortParam();
  const { keyword, setKeyword, clearKeyword } = useKeywordParam();
  const { championsOnly, toggleChampions, clearChampions } =
    useChampionsParam();

  const { pageAbilities, page, totalPages, totalCount } =
    useAbilityResults(abilities);

  useReloadScrollRestoration();

  // 조건·페이지가 바뀌면 결과 위로 올린다 (빈 결과 초기화 뒤 포커스를 찾는 범위이기도 하다)
  const sectionRef = useRef<HTMLElement>(null);

  useScrollToResultsTop(pageAbilities, sectionRef);

  const sortLabel = getSortLabel(sortState);
  const count = totalCount.toLocaleString('ko-KR');

  // 칩을 모두 지운 뒤 포커스를 ⚙로 옮길 때 찾는 영역 (툴바)
  const toolbarRef = useRef<HTMLDivElement>(null);

  // 빈 결과의 초기화: 검색어와 챔피언스 토글을 함께 지운다 (정렬은 둔다)
  const resetAll = () => {
    clearKeyword();
    clearChampions();
  };

  const empty = (
    <ListResultEmpty>
      <ListResultEmptyIcon />
      <ListResultEmptyTitle>검색 결과가 없어요</ListResultEmptyTitle>
      <ListResultEmptyDescription>
        조건에 맞는 특성을 찾지 못했어요
      </ListResultEmptyDescription>
      <ListResultEmptyReset onReset={resetAll} focusRootRef={sectionRef} />
    </ListResultEmpty>
  );

  return (
    <>
      <ScrollToTopButton />
      <div className="flex flex-col">
        <section
          ref={sectionRef}
          // 툴바 → 콘텐츠(카드·표) 12px · md 이상 24px (기술 목록과 같다)
          className="flex flex-col w-full scroll-mt-(--header-height) gap-y-3 md:gap-y-6"
        >
          {/* 검색 · 필터(챔피언스에서 처음 등장 토글) / 개수 · 정렬 / 칩 */}
          <ListToolbar ref={toolbarRef}>
            <ListToolbarSearch
              value={keyword}
              onCommit={setKeyword}
              placeholder={'특성 이\u200B름으로 검색'}
              label="특성 검색"
            />
            <ListToolbarFilters>
              <AllFilter
                selectedCount={championsOnly ? 1 : 0}
                resultLabel={`${count}개 보기`}
                canReset={championsOnly}
                onReset={clearChampions}
              >
                <FilterSection title="등장" count={championsOnly ? 1 : 0}>
                  {/* 선택지 하나라 이름 길이대로 (격자 칸이면 이름이 잘린다) */}
                  <FilterChoiceWrap label="등장">
                    <FilterChoice
                      label={CHAMPIONS_LABEL}
                      pressed={championsOnly}
                      onPressedChange={toggleChampions}
                    />
                  </FilterChoiceWrap>
                </FilterSection>
              </AllFilter>
              <ListToolbarFilterGroups>
                <FilterToggleButton
                  label={CHAMPIONS_LABEL}
                  pressed={championsOnly}
                  onPressedChange={toggleChampions}
                />
              </ListToolbarFilterGroups>
            </ListToolbarFilters>
            <ListToolbarSummary>
              <ListToolbarCount
                subject="특성"
                value={`${count}개`}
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
            <ListToolbarChips hidden={!championsOnly}>
              <FilterChips focusRootRef={toolbarRef}>
                <FilterChipList>
                  {championsOnly && (
                    <FilterChip
                      label={CHAMPIONS_LABEL}
                      onRemove={toggleChampions}
                    />
                  )}
                </FilterChipList>
                <FilterChipsClear onClear={clearChampions} />
              </FilterChips>
            </ListToolbarChips>
          </ListToolbar>

          {/* 결과가 없으면 목록은 안내로 바꾸고, 표는 머리글을 남긴 채 본문에 안내를 보인다 */}
          <div className="lg:hidden">
            {totalCount === 0 ? (
              empty
            ) : (
              <AbilityList abilities={pageAbilities} />
            )}
          </div>
          <div className="hidden lg:block">
            <Table columns={ABILITY_TABLE_COLUMNS}>
              <TableHeader
                columns={ABILITY_TABLE_COLUMNS}
                sortState={sortState}
                onSort={toggleSort}
              />
              <TableBody>
                {pageAbilities.length === 0 ? (
                  <TableEmpty colSpan={ABILITY_TABLE_COLUMNS.length}>
                    {empty}
                  </TableEmpty>
                ) : (
                  <TableRows
                    rows={pageAbilities}
                    columns={ABILITY_TABLE_COLUMNS}
                    getRowKey={getAbilityKey}
                  />
                )}
              </TableBody>
            </Table>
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
