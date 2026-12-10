'use client';

import { cn } from '@/_shared/lib/cn';

import { MD_QUERY } from '@/_shared/lib/breakpoint';
import {
  MOVE_FILTER_GROUP_TITLE,
  useFilterOptions,
  useFilterParam,
  type MoveFilterGroup,
} from '../../model/filter';
import { FilterGroupPopover, FilterOption } from './base';
import OptionIcon from './option-icon';

interface FilterPopoverProps {
  group: MoveFilterGroup;
}

// 그룹별 팝오버 폭·배열. 선택지가 3개 이하면 세로 한 줄, 많으면 격자
const POPOVER_STYLES: Record<
  MoveFilterGroup,
  { popover: string; list: string }
> = {
  // 400px: 선택지 하나 116px ((400 - 안쪽 여백 16 × 2 - 간격 10 × 2) / 3)
  type: { popover: cn('w-100'), list: cn('grid-cols-3') },
  // 148px: 선택지 하나를 타입과 같은 116px로 (116 + 안쪽 여백 16 × 2)
  damageClass: { popover: cn('w-37'), list: cn('grid-cols-1') },
};

// md 이상: 그룹 하나만 고르는 팝오버 [타입 ⌄]
export default function FilterPopover({ group }: FilterPopoverProps) {
  const { filter } = useFilterParam();

  return (
    <FilterGroupPopover
      title={MOVE_FILTER_GROUP_TITLE[group]}
      selectedCount={filter[group].length}
      media={MD_QUERY}
      triggerClassName="max-md:hidden"
      className={POPOVER_STYLES[group].popover}
    >
      <PopoverOptionList group={group} />
    </FilterGroupPopover>
  );
}

// 팝오버 안 선택지 버튼 [아이콘 이름]. 고르는 즉시 반영
function PopoverOptionList({ group }: { group: MoveFilterGroup }) {
  const options = useFilterOptions();
  const { filter, toggleFilter } = useFilterParam();

  return (
    <div
      role="group"
      aria-label={MOVE_FILTER_GROUP_TITLE[group]}
      className={cn('grid gap-2.5', POPOVER_STYLES[group].list)}
    >
      {options[group].map((option) => (
        <FilterOption
          key={option.value}
          pressed={filter[group].includes(option.value)}
          onPressedChange={() => toggleFilter(group, option.value)}
          className="w-full min-w-0 gap-1.5 rounded-4xl pl-3.5"
        >
          <OptionIcon option={option} className="size-6.5" />
          <span className="flex-1 truncate">{option.label}</span>
        </FilterOption>
      ))}
    </div>
  );
}
