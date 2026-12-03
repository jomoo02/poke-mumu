'use client';

import { cn } from '@/_shared/lib/cn';

import { MD_QUERY } from '../../lib/breakpoint';
import {
  MOVE_FILTER_GROUP_TITLE,
  useFilterParam,
  type MoveFilterGroup,
} from '../../model/filter';
import { FilterGroupPopover } from './base';
import FilterOptionListV2 from './filter-option-list-v2';

interface FilterPopoverProps {
  group: MoveFilterGroup;
}

// 팝오버 폭: 선택지 하나 104px 기준 3열 (104 × 3 + 간격 6 × 2 + 안쪽 여백 10 × 2 = 344px)
const POPOVER_WIDTH_CLASS_NAME = cn('w-86');

// md 이상: 그룹 하나만 고르는 팝오버 [타입 ⌄]
export default function FilterPopover({ group }: FilterPopoverProps) {
  const { filter } = useFilterParam();

  return (
    <FilterGroupPopover
      title={MOVE_FILTER_GROUP_TITLE[group]}
      selectedCount={filter[group].length}
      media={MD_QUERY}
      triggerClassName="max-md:hidden"
      className={POPOVER_WIDTH_CLASS_NAME}
    >
      <FilterOptionListV2 group={group} className="gap-2" />
    </FilterGroupPopover>
  );
}
