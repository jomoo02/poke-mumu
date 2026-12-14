'use client';

import { createContext, use, type ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';

import { FilterOption } from './filter-option';

/**
 * 선택지가 놓인 곳. 같은 선택지도 통합 필터 섹션(panel)과 그룹 팝오버(popover)에서 배열·여백·아이콘 크기가 다르다.
 * FilterGroupPopover가 popover로 감싸고, 그 밖은 panel이다. 그리는 환경일 뿐 데이터는 담지 않는다
 */
type FilterChoicePlace = 'panel' | 'popover';

const FilterChoicePlaceContext = createContext<FilterChoicePlace>('panel');

// 선택지 배열: 칸을 채우는 격자(fill) · 이름 길이대로 줄바꿈(wrap). FilterChoiceGrid·FilterChoiceWrap이 정한다
type FilterChoiceFit = 'fill' | 'wrap';

const FilterChoiceFitContext = createContext<FilterChoiceFit>('fill');

// 격자 열 수 (팝오버). 통합 필터 안은 늘 3열 (화면 369px 이하는 2열)
type FilterChoiceColumns = 1 | 3;

/**
 * 격자: 통합 필터는 남는 폭을 3등분 (max-[370px]은 370px 미만에서 2열).
 * 팝오버는 칸을 116px로 고정해 팝오버 폭이 내용을 따른다 (3열 400px · 1열 148px, 안쪽 여백 16 × 2 포함)
 */
const GRID_CLASS_NAME: Record<
  FilterChoicePlace,
  Record<FilterChoiceColumns, string>
> = {
  panel: {
    3: cn('grid grid-cols-3 gap-2.5 max-[370px]:grid-cols-2'),
    1: cn('grid grid-cols-3 gap-2.5 max-[370px]:grid-cols-2'),
  },
  popover: {
    3: cn('grid grid-cols-[repeat(3,7.25rem)] gap-2.5'),
    1: cn('grid grid-cols-[7.25rem] gap-2.5'),
  },
};

// 줄바꿈: 팝오버는 폭을 고정해야 줄이 바뀐다 (368px + 안쪽 여백 = 400px, 3열 격자와 같은 폭)
const WRAP_CLASS_NAME: Record<FilterChoicePlace, string> = {
  panel: cn('flex flex-wrap gap-2.5'),
  popover: cn('flex w-92 flex-wrap gap-2.5'),
};

// 격자 칸은 칸 폭을 채우고 넘치는 이름은 말줄임, wrap은 이름 길이대로
const CHOICE_CLASS_NAME: Record<
  FilterChoicePlace,
  Record<FilterChoiceFit, string>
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

interface FilterChoiceGroupProps {
  // 접근 이름 (그룹 이름 '타입')
  label: string;
  children: ReactNode;
}

interface FilterChoiceGridProps extends FilterChoiceGroupProps {
  // 팝오버 열 수. 선택지가 3개 이하처럼 적으면 1 (기본 3)
  popoverColumns?: FilterChoiceColumns;
}

// 선택지를 칸 격자로 (타입처럼 선택지가 많고 이름이 짧은 그룹)
export function FilterChoiceGrid({
  label,
  popoverColumns = 3,
  children,
}: FilterChoiceGridProps) {
  const place = use(FilterChoicePlaceContext);

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="filter-choice-grid"
      className={GRID_CLASS_NAME[place][popoverColumns]}
    >
      <FilterChoiceFitContext value="fill">{children}</FilterChoiceFitContext>
    </div>
  );
}

// 선택지를 이름 길이대로 줄바꿈 (모습처럼 이름 길이가 제각각인 그룹)
export function FilterChoiceWrap({ label, children }: FilterChoiceGroupProps) {
  const place = use(FilterChoicePlaceContext);

  return (
    <div
      role="group"
      aria-label={label}
      data-slot="filter-choice-wrap"
      className={WRAP_CLASS_NAME[place]}
    >
      <FilterChoiceFitContext value="wrap">{children}</FilterChoiceFitContext>
    </div>
  );
}

interface FilterChoiceProps {
  label: string;
  pressed: boolean;
  onPressedChange: () => void;
  // 더 고를 수 없음 (예: 타입은 2개까지)
  disabled?: boolean;
  // 이름 앞 아이콘. 크기는 놓인 곳이 정해 className으로 넘긴다
  icon?: (className: string) => ReactNode;
}

// 선택지 버튼 [아이콘 이름]. 고르는 즉시 반영. 토글 하나도 이것으로 그린다 (고르면 테두리·배경)
export function FilterChoice({
  label,
  pressed,
  onPressedChange,
  disabled,
  icon,
}: FilterChoiceProps) {
  const place = use(FilterChoicePlaceContext);
  const fit = use(FilterChoiceFitContext);

  return (
    <FilterOption
      data-slot="filter-choice"
      pressed={pressed}
      disabled={disabled}
      onPressedChange={onPressedChange}
      className={CHOICE_CLASS_NAME[place][fit]}
    >
      {icon?.(ICON_CLASS_NAME[place])}
      <span
        className={cn(fit === 'wrap' ? 'whitespace-nowrap' : 'flex-1 truncate')}
      >
        {label}
      </span>
    </FilterOption>
  );
}

export { FilterChoicePlaceContext };
