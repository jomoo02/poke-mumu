import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';
import { Button } from '@/_shared/ui/button';

interface FilterOptionProps extends Omit<
  ComponentProps<typeof Button>,
  'variant' | 'size' | 'onClick' | 'children'
> {
  pressed: boolean;
  onPressedChange: () => void;
  label: string;
  // 24px. 있으면 [아이콘 이름] 왼쪽 정렬, 없으면 [이름] 가운데 정렬
  icon?: ReactNode;
}

// 선택지 묶음. 기본 한 줄 3개, 글자가 긴 그룹은 className(grid-cols-N)으로 바꾼다
export function FilterOptionGrid({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      role="group"
      className={cn('grid grid-cols-3 gap-1.5', className)}
      {...props}
    />
  );
}

/**
 * 선택지 버튼. 고르면 테두리를 진하게, 배경을 옅게 칠한다 (아이콘이 있든 없든 같다. 폭이 변하지 않는다).
 * 높이: md 미만 40px, md 이상 36px. 폭 352px 미만은 여백을 줄여 세 글자 타입이 잘리지 않게 한다
 */
export function FilterOption({
  pressed,
  onPressedChange,
  label,
  icon,
  className,
  ...props
}: FilterOptionProps) {
  return (
    <Button
      variant="outline"
      aria-pressed={pressed}
      onClick={onPressedChange}
      className={cn(
        'w-full min-w-0 cursor-pointer rounded-xl px-2.5 transition-none max-[22rem]:px-2 active:not-aria-[haspopup]:translate-y-0 md:h-9',
        'aria-pressed:border-primary/70 aria-pressed:bg-primary/5 aria-pressed:hover:bg-primary/10',
        'dark:aria-pressed:bg-primary/20 dark:aria-pressed:hover:bg-primary/25',
        icon ? 'justify-start' : 'justify-center',
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-2 max-[22rem]:gap-1.5">
        {icon}
        <span className="truncate">{label}</span>
      </span>
    </Button>
  );
}
