import type { ComponentProps } from 'react';
import { ChevronDownIcon, SlidersHorizontalIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';
import { Button } from '@/_shared/ui/button';
import { Skeleton } from '@/_shared/ui/skeleton';

// 통합 필터 [⚙] 크기·보이는 구간. md 미만 드로어 트리거는 툴바 첫 줄 검색창(44px) 옆이라 같은 높이,
// md 이상 다이얼로그 트리거는 40px. AllFilter와 스켈레톤이 함께 쓴다
const ALL_FILTER_TRIGGER_CLASS_NAME = {
  drawer: cn('size-11 md:hidden'),
  dialog: cn('size-10 max-md:hidden'),
};

// 필터 트리거 공통 색: 평소 회색 채움, 고른 값이 있으면 primary 채움
const TRIGGER_CLASS_NAME = cn(
  'shrink-0 cursor-pointer group',
  'bg-input/50 dark:bg-input/70 text-foreground hover:bg-input/80 dark:hover:bg-input aria-expanded:bg-input/80 dark:aria-expanded:bg-input',
);

const TRIGGER_ACTIVE_CLASS_NAME = cn(
  'border-transparent bg-primary text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground aria-expanded:bg-primary/80 aria-expanded:text-primary-foreground dark:bg-primary dark:hover:bg-primary/80 dark:aria-expanded:bg-primary/80',
);

const TRIGGER_ICON_CLASS_NAME = cn('text-foreground/70');

const TRIGGER_ICON_ACTIVE_CLASS_NAME = cn('text-primary-foreground');

interface FilterTriggerProps extends Omit<
  ComponentProps<typeof Button>,
  'children'
> {
  // 패널 제목 ('필터'). 접근 이름은 '필터, 2개 선택됨'
  title: string;
  selectedCount: number;
}

/**
 * 통합 필터 트리거 [⚙]. 고른 값이 있으면 채운다.
 * data-filter-trigger: 칩을 모두 지운 뒤·빈 결과의 초기화 뒤 포커스를 돌려줄 대상 (focusVisibleFilterTrigger).
 * Drawer·DialogTrigger가 render로 넘기는 props(onClick·ref·aria-*)까지 받는다
 */
export function FilterTrigger({
  title,
  selectedCount,
  className,
  ...props
}: FilterTriggerProps) {
  const active = selectedCount > 0;

  return (
    <Button
      data-filter-trigger
      variant="secondary"
      size="icon"
      aria-label={active ? `${title}, ${selectedCount}개 선택됨` : title}
      className={cn(
        TRIGGER_CLASS_NAME,
        'relative transition-none',
        active && TRIGGER_ACTIVE_CLASS_NAME,
        className,
      )}
      {...props}
    >
      <SlidersHorizontalIcon
        aria-hidden
        className={cn(
          'size-4.25 md:size-4',
          TRIGGER_ICON_CLASS_NAME,
          active && TRIGGER_ICON_ACTIVE_CLASS_NAME,
        )}
      />
    </Button>
  );
}

/**
 * 그룹 필터 트리거 [타입 ⌄] · 고르면 [타입 2 ⌄] 채움. 접근 이름 '타입 필터, 2개 선택됨'.
 * PopoverTrigger가 render로 넘기는 props까지 받는다
 */
export function FilterGroupTrigger({
  title,
  selectedCount,
  className,
  ...props
}: FilterTriggerProps) {
  const active = selectedCount > 0;

  return (
    <Button
      variant="secondary"
      aria-label={
        active ? `${title} 필터, ${selectedCount}개 선택됨` : `${title} 필터`
      }
      className={cn(
        TRIGGER_CLASS_NAME,
        'flex transition-none',
        active && TRIGGER_ACTIVE_CLASS_NAME,
        className,
      )}
      {...props}
    >
      {active ? `${title} ${selectedCount}` : title}
      <ChevronDownIcon
        aria-hidden
        data-icon="inline-end"
        className={cn(
          'size-4.5 group-aria-expanded:rotate-180',
          TRIGGER_ICON_CLASS_NAME,
          active && TRIGGER_ICON_ACTIVE_CLASS_NAME,
        )}
      />
    </Button>
  );
}

interface FilterToggleButtonProps {
  // 버튼 글자 ('챔피언스에서 처음 등장'). 접근 이름도 이것 (켜짐은 aria-pressed로 읽힌다)
  label: string;
  pressed: boolean;
  onPressedChange: () => void;
}

/**
 * md 이상 토글 필터 [챔피언스에서 처음 등장]: 그룹 트리거와 같은 모양에 아이콘 없이, 켜면 채운다 (다시 누르면 끈다).
 * md 미만은 숨긴다 (통합 필터 안 선택지로 고른다)
 */
export function FilterToggleButton({
  label,
  pressed,
  onPressedChange,
}: FilterToggleButtonProps) {
  return (
    <Button
      variant="secondary"
      aria-pressed={pressed}
      onClick={onPressedChange}
      className={cn(
        TRIGGER_CLASS_NAME,
        'flex transition-none max-md:hidden',
        pressed && TRIGGER_ACTIVE_CLASS_NAME,
      )}
    >
      {label}
    </Button>
  );
}

// [⚙] 자리 (AllFilter와 같은 두 트리거 크기·보이는 구간)
export function FilterTriggerSkeleton() {
  return (
    <>
      <Skeleton
        className={cn(ALL_FILTER_TRIGGER_CLASS_NAME.drawer, 'rounded-full')}
      />
      <Skeleton
        className={cn(ALL_FILTER_TRIGGER_CLASS_NAME.dialog, 'rounded-full')}
      />
    </>
  );
}

/**
 * [타입 ⌄] 자리. 실제 버튼(Button 기본 크기)과 같은 높이·패딩·글자에 제목을 투명하게 넣어 폭이 저절로 맞는다.
 * 고른 값('타입 2')은 로드 전에는 몰라 넣지 않는다
 */
export function FilterGroupTriggerSkeleton({ title }: { title: string }) {
  return (
    <Skeleton
      className={cn(
        'flex h-10 shrink-0 items-center gap-1.5 rounded-4xl border border-transparent pr-3 pl-4 text-sm font-medium',
      )}
    >
      <span className="invisible">{title}</span>
      <span className="size-4.5" />
    </Skeleton>
  );
}

// [챔피언스에서 처음 등장] 자리 (FilterToggleButton: 아이콘 없이 양쪽 여백 16px)
export function FilterToggleButtonSkeleton({ label }: { label: string }) {
  return (
    <Skeleton
      className={cn(
        'flex h-10 shrink-0 items-center rounded-4xl border border-transparent px-4 text-sm font-medium',
      )}
    >
      <span className="invisible">{label}</span>
    </Skeleton>
  );
}

export { ALL_FILTER_TRIGGER_CLASS_NAME };
