'use client';

import { MD_QUERY } from '@/_shared/lib/breakpoint';
import { cn } from '@/_shared/lib/cn';

import FilterChoiceList from './filter-choice-list';
import { FilterGroupPopover } from './filter-group-popover';
import type { FilterGroupLayout, FilterView } from './filter-view';

// 팝오버 폭. 400px: 격자 칸 하나 116px ((400 - 안쪽 여백 16 × 2 - 간격 10 × 2) / 3),
// 148px: 1열 칸 하나를 격자와 같은 116px로 (116 + 안쪽 여백 16 × 2)
const POPOVER_WIDTH_CLASS_NAME: Record<FilterGroupLayout, string> = {
  grid: cn('w-100'),
  list: cn('w-37'),
  wrap: cn('w-100'),
};

/**
 * md 이상: 그룹마다 그 그룹만 고르는 팝오버 [타입 ⌄] [분류 ⌄] (배열 순서대로). 고르는 즉시 반영
 */
export default function FilterPopovers<G extends string>({
  filter,
}: {
  filter: FilterView<G>;
}) {
  return filter.groups.map((group) => (
    <FilterGroupPopover
      key={group.group}
      title={group.title}
      selectedCount={group.selectedCount}
      media={MD_QUERY}
      triggerClassName="max-md:hidden"
      className={POPOVER_WIDTH_CLASS_NAME[group.layout]}
    >
      <FilterChoiceList
        group={group}
        place="popover"
        onToggle={filter.onToggle}
      />
    </FilterGroupPopover>
  ));
}
