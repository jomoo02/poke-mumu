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
  FilterToggleButton,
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
import {
  MOVE_FILTER_GROUPS,
  MOVE_FILTER_GROUP_TITLE,
  SORT_OPTIONS,
  getOrderOptions,
  getSortLabel,
  type MoveFilterGroup,
  type MoveSort,
  type SortKey,
  type SortOrder,
} from '@/_entities/move';

import { useFilterOptions, useFilterParam } from '../model/filter';
import { useNewMoveParam } from '../model/new-move';
import OptionIcon from './option-icon';

// 그룹 팝오버 열 수: 타입은 3열 격자, 분류(3개)는 1열
const POPOVER_COLUMNS: Record<MoveFilterGroup, 1 | 3> = {
  type: 3,
  damageClass: 1,
};

// 토글 이름 (툴바 버튼 · 통합 필터 선택지)
const NEW_MOVE_LABEL = '이 게임에서 처음 등장';

// 고른 칩은 짧게: 칩 줄이 좁고(모바일 가로 스크롤), 제목(게임 + 기술)이 이미 '이 게임'을 말한다
const NEW_MOVE_CHIP_LABEL = '처음 등장';

// 정렬 상태와 바꾸기 (useSortParam 값을 그대로 넘긴다)
interface ToolbarSort {
  sortState: MoveSort;
  onSelectKey: (key: SortKey) => void;
  onSelectOrder: (order: SortOrder) => void;
}

interface ToolbarProps {
  // 지금 결과 수 (개수 줄 · 패널 아래 버튼 'N개 보기')
  resultCount: number;
  sort: ToolbarSort;
  // 이 게임에서 처음 나온 기술이 있는지 (게임별 목록). 있으면 '이 게임에서 처음 등장' 토글을 보인다
  hasNewMoves: boolean;
}

/**
 * 기술 목록 툴바: 공용 배치(ListToolbar)에 기술 필터·정렬·칩을 넣는다.
 * [⚙]는 필터 그룹 전부 (md 미만 드로어 · md 이상 다이얼로그), 그룹 버튼은 그 그룹만 (md 이상 팝오버)
 */
export default function Toolbar({
  resultCount,
  sort,
  hasNewMoves,
}: ToolbarProps) {
  const count = resultCount.toLocaleString('ko-KR');
  const sortLabel = getSortLabel(sort.sortState);
  const { keyword, setKeyword } = useKeywordParam();

  const options = useFilterOptions();
  const { filter, selectedItems, isFilterActive, toggleFilter, resetFilters } =
    useFilterParam();
  const { newOnly, toggleNewMoves, clearNewMoves } = useNewMoveParam();

  // 토글은 새 기술이 있는 게임에서만 보이고, 그때만 켜진 것으로 센다
  const isNewOn = hasNewMoves && newOnly;
  const selectedCount = selectedItems.length + (isNewOn ? 1 : 0);

  // 초기화: 그룹 필터와 토글을 함께 끈다 (같은 틱의 쓰기는 URL 갱신 한 번)
  const resetAll = () => {
    resetFilters();
    clearNewMoves();
  };

  const rootRef = useRef<HTMLDivElement>(null);

  // 그룹 하나의 선택지 (통합 필터 섹션 · 그룹 팝오버가 함께 쓴다)
  const renderChoices = (group: MoveFilterGroup) => (
    <FilterChoiceGrid
      label={MOVE_FILTER_GROUP_TITLE[group]}
      popoverColumns={POPOVER_COLUMNS[group]}
    >
      {options[group].map((option) => (
        <FilterChoice
          key={option.value}
          label={option.label}
          pressed={filter[group].includes(option.value)}
          onPressedChange={() => toggleFilter(group, option.value)}
          icon={(className) => (
            <OptionIcon option={option} className={className} />
          )}
        />
      ))}
    </FilterChoiceGrid>
  );

  return (
    <ListToolbar ref={rootRef}>
      <ListToolbarSearch
        value={keyword}
        onCommit={setKeyword}
        placeholder={'기술 이\u200B름으로 검색'}
        label="기술 검색"
      />
      <ListToolbarFilters>
        <AllFilter
          selectedCount={selectedCount}
          resultLabel={`${count}개 보기`}
          canReset={isFilterActive || isNewOn}
          onReset={resetAll}
        >
          {MOVE_FILTER_GROUPS.map((group) => (
            <FilterSection
              key={group}
              title={MOVE_FILTER_GROUP_TITLE[group]}
              count={filter[group].length}
            >
              {renderChoices(group)}
            </FilterSection>
          ))}
          {hasNewMoves && (
            <FilterSection title="등장" count={isNewOn ? 1 : 0}>
              {/* 선택지 하나라 이름 길이대로 (격자 칸이면 이름이 잘린다) */}
              <FilterChoiceWrap label="등장">
                <FilterChoice
                  label={NEW_MOVE_LABEL}
                  pressed={isNewOn}
                  onPressedChange={toggleNewMoves}
                />
              </FilterChoiceWrap>
            </FilterSection>
          )}
        </AllFilter>
        <ListToolbarFilterGroups>
          {MOVE_FILTER_GROUPS.map((group) => (
            <FilterGroupPopover
              key={group}
              title={MOVE_FILTER_GROUP_TITLE[group]}
              selectedCount={filter[group].length}
            >
              {renderChoices(group)}
            </FilterGroupPopover>
          ))}
          {hasNewMoves && (
            <FilterToggleButton
              label={NEW_MOVE_LABEL}
              pressed={isNewOn}
              onPressedChange={toggleNewMoves}
            />
          )}
        </ListToolbarFilterGroups>
      </ListToolbarFilters>
      {/* 결과 수·정렬 알림 (화면에 보이지 않음). 개수 표시는 2026-12-18에 없앴다 */}
      <ListToolbarCount
        subject="기술"
        value={`${count}개`}
        suffix={sortLabel}
      />
      <ListToolbarChips hidden={selectedCount === 0}>
        <FilterChips focusRootRef={rootRef}>
          <FilterChipList>
            {selectedItems.map((item) => (
              <FilterChip
                key={`${item.group}-${item.value}`}
                label={item.label}
                onRemove={() => toggleFilter(item.group, item.value)}
              />
            ))}
            {isNewOn && (
              <FilterChip
                label={NEW_MOVE_CHIP_LABEL}
                onRemove={toggleNewMoves}
              />
            )}
          </FilterChipList>
          <FilterChipsClear onClear={resetAll} />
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
