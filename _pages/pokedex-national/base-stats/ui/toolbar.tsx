'use client';

import { useRef } from 'react';

import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  AllFilter,
  FilterChip,
  FilterChipList,
  FilterChips,
  FilterChipsClear,
  FilterChoice,
  FilterChoiceGrid,
  FilterChoiceWrap,
  FilterGroupPopover,
  FilterSection,
} from '@/_shared/ui/filter';
import {
  ListToolbar,
  ListToolbarChips,
  ListToolbarCount,
  ListToolbarFilterGroups,
  ListToolbarFilters,
  ListToolbarSearch,
} from '@/_shared/ui/list-toolbar';
import {
  SortBar,
  SortKeySelect,
  SortOrderToggle,
} from '@/_shared/ui/sort-menu';
import { TypeIcon } from '@/_entities/type';

import {
  POKE_FILTER_GROUPS,
  POKE_FILTER_GROUP_TITLE,
  POKE_FILTER_RULES,
  useFilterOptions,
  useFilterParam,
  type PokeFilterGroup,
} from '../model/filter';
import {
  SORT_OPTIONS,
  getOrderOptions,
  getSortLabel,
  type PokeSort,
  type SortKey,
  type SortOrder,
} from '../model/sort';

// 선택지 배열: 타입·세대는 3열 격자, 모습은 이름 길이가 제각각이라 줄바꿈
const WRAP_GROUPS: ReadonlySet<PokeFilterGroup> = new Set(['form']);

// 정렬 상태와 바꾸기 (useSortParam 값을 그대로 넘긴다)
interface ToolbarSort {
  sortState: PokeSort;
  onSelectKey: (key: SortKey) => void;
  onSelectOrder: (order: SortOrder) => void;
}

interface ToolbarProps {
  // 지금 결과 수 (개수 줄 · 필터 패널의 'N마리 보기')
  resultCount: number;
  sort: ToolbarSort;
}

// 전국도감 종족값 툴바: 공용 배치(ListToolbar)에 도감 필터·정렬·칩을 넣는다
export default function Toolbar({ resultCount, sort }: ToolbarProps) {
  const count = resultCount.toLocaleString('ko-KR');
  const sortLabel = getSortLabel(sort.sortState);
  const { keyword, setKeyword } = useKeywordParam();

  const options = useFilterOptions();
  const { filter, selectedItems, isFilterActive, toggleFilter, resetFilters } =
    useFilterParam();

  const rootRef = useRef<HTMLDivElement>(null);

  // 그룹 하나의 선택지 (통합 필터 섹션 · 그룹 팝오버가 함께 쓴다)
  const renderChoices = (group: PokeFilterGroup) => {
    const selected = filter[group];
    // 최대 개수까지 골랐으면 (타입 2개) 나머지는 고를 수 없다: 더 고르면 결과가 항상 빈다
    const max = POKE_FILTER_RULES[group].max;
    const isFull = max !== undefined && selected.length >= max;

    const choices = options[group].map((option) => {
      const isSelected = selected.includes(option.value);
      const { type } = option;

      return (
        <FilterChoice
          key={option.value}
          label={option.label}
          pressed={isSelected}
          disabled={isFull && !isSelected}
          onPressedChange={() => toggleFilter(group, option.value)}
          icon={
            type
              ? (className) => (
                  <TypeIcon type={type} decorative className={className} />
                )
              : undefined
          }
        />
      );
    });

    const label = POKE_FILTER_GROUP_TITLE[group];

    return WRAP_GROUPS.has(group) ? (
      <FilterChoiceWrap label={label}>{choices}</FilterChoiceWrap>
    ) : (
      <FilterChoiceGrid label={label}>{choices}</FilterChoiceGrid>
    );
  };

  return (
    <ListToolbar ref={rootRef}>
      <ListToolbarSearch
        value={keyword}
        onCommit={setKeyword}
        placeholder={'이\u200B름·도감번호 검색'}
        label="포켓몬 검색 (이름·도감번호)"
      />
      <ListToolbarFilters>
        <AllFilter
          selectedCount={selectedItems.length}
          resultLabel={`${count}마리 보기`}
          canReset={isFilterActive}
          onReset={resetFilters}
        >
          {POKE_FILTER_GROUPS.map((group) => (
            <FilterSection
              key={group}
              title={POKE_FILTER_GROUP_TITLE[group]}
              count={filter[group].length}
            >
              {renderChoices(group)}
            </FilterSection>
          ))}
        </AllFilter>
        <ListToolbarFilterGroups>
          {POKE_FILTER_GROUPS.map((group) => (
            <FilterGroupPopover
              key={group}
              title={POKE_FILTER_GROUP_TITLE[group]}
              selectedCount={filter[group].length}
            >
              {renderChoices(group)}
            </FilterGroupPopover>
          ))}
        </ListToolbarFilterGroups>
      </ListToolbarFilters>
      {/* 결과 수·정렬 알림 (화면에 보이지 않음). 개수 표시는 2026-12-18에 없앴다 */}
      <ListToolbarCount
        subject="포켓몬"
        value={`${count}마리`}
        suffix={sortLabel}
      />
      <ListToolbarChips hidden={selectedItems.length === 0}>
        <FilterChips focusRootRef={rootRef}>
          <FilterChipList>
            {selectedItems.map((item) => (
              <FilterChip
                key={`${item.group}-${item.value}`}
                label={item.label}
                onRemove={() => toggleFilter(item.group, item.value)}
              />
            ))}
          </FilterChipList>
          <FilterChipsClear onClear={resetFilters} />
        </FilterChips>
      </ListToolbarChips>
      {/* lg 미만 정렬 줄: 칩 아래 맨 끝 줄 (화면 순서 = 키보드 순서). lg 이상은 표 머리글로 정렬한다 */}
      <SortBar>
        <SortKeySelect
          value={sort.sortState.sort}
          options={SORT_OPTIONS}
          onSelect={sort.onSelectKey}
        />
        <SortOrderToggle
          value={sort.sortState.order}
          options={getOrderOptions(sort.sortState.sort)}
          onSelect={sort.onSelectOrder}
        />
      </SortBar>
    </ListToolbar>
  );
}
