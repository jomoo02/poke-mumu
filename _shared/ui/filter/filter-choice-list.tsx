import { cn } from '@/_shared/lib/cn';

import { FilterOption } from './filter-option';
import type { FilterGroupLayout, FilterGroupView } from './filter-view';

// 어디에 그리는지 (통합 필터 섹션 · 그룹 팝오버). 같은 그룹도 배열·아이콘 크기가 다르다
type FilterChoicePlace = 'panel' | 'popover';

const LIST_CLASS_NAME: Record<
  FilterChoicePlace,
  Record<FilterGroupLayout, string>
> = {
  // 통합 필터: 격자는 한 줄 3개, 화면 369px 이하는 2개 (max-[370px]은 370px 미만)
  panel: {
    grid: cn('grid grid-cols-3 gap-2.5 max-[370px]:grid-cols-2'),
    list: cn('grid grid-cols-3 gap-2.5 max-[370px]:grid-cols-2'),
    wrap: cn('flex flex-wrap gap-2.5'),
  },
  popover: {
    grid: cn('grid grid-cols-3 gap-2.5'),
    list: cn('grid grid-cols-1 gap-2.5'),
    wrap: cn('flex flex-wrap gap-2.5'),
  },
};

// 격자 칸은 칸 폭을 채우고 넘치는 이름은 말줄임, wrap은 이름 길이대로
const OPTION_CLASS_NAME: Record<
  FilterChoicePlace,
  { fill: string; wrap: string }
> = {
  panel: {
    fill: cn('w-full min-w-0 gap-1.5 rounded-4xl px-3'),
    wrap: cn('gap-1.5 rounded-4xl px-3.5'),
  },
  popover: {
    fill: cn('w-full min-w-0 gap-1.5 rounded-4xl pl-3.5'),
    wrap: cn('gap-1.5 rounded-4xl px-3.5'),
  },
};

const ICON_CLASS_NAME: Record<FilterChoicePlace, string> = {
  panel: cn('size-6.25'),
  popover: cn('size-6.5'),
};

interface FilterChoiceListProps<G extends string> {
  group: FilterGroupView<G>;
  place: FilterChoicePlace;
  onToggle: (group: G, value: string) => void;
}

// 그룹 하나의 선택지 버튼 [아이콘 이름]. 고르는 즉시 반영
export default function FilterChoiceList<G extends string>({
  group,
  place,
  onToggle,
}: FilterChoiceListProps<G>) {
  const isWrap = group.layout === 'wrap';
  const optionClassName = OPTION_CLASS_NAME[place][isWrap ? 'wrap' : 'fill'];

  return (
    <div
      role="group"
      aria-label={group.title}
      className={LIST_CLASS_NAME[place][group.layout]}
    >
      {group.options.map((option) => (
        <FilterOption
          key={option.value}
          pressed={option.selected}
          disabled={option.disabled}
          onPressedChange={() => onToggle(group.group, option.value)}
          className={optionClassName}
        >
          {option.renderIcon?.(ICON_CLASS_NAME[place])}
          <span
            className={cn(isWrap ? 'whitespace-nowrap' : 'flex-1 truncate')}
          >
            {option.label}
          </span>
        </FilterOption>
      ))}
    </div>
  );
}
