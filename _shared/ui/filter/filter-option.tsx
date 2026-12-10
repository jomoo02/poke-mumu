import type { ComponentProps } from 'react';

import { cn } from '@/_shared/lib/cn';
import { Button } from '@/_shared/ui/button';

interface FilterOptionProps extends Omit<
  ComponentProps<typeof Button>,
  'variant' | 'onClick' | 'aria-pressed'
> {
  pressed: boolean;
  onPressedChange: () => void;
}

/**
 * 선택지 버튼의 색·상태만 정한다: 고르면 테두리를 진하게, 배경을 옅게 (아이콘이 있든 없든 같다).
 * 크기·모서리·정렬·간격과 내용(아이콘·이름)은 쓰는 곳에서 className·children으로 정한다
 */
export function FilterOption({
  pressed,
  onPressedChange,
  className,
  ...props
}: FilterOptionProps) {
  return (
    <Button
      variant="outline"
      aria-pressed={pressed}
      onClick={onPressedChange}
      className={cn(
        'cursor-pointer transition-none active:not-aria-[haspopup]:translate-y-0',
        'aria-pressed:border-primary/70 aria-pressed:bg-primary/5',
        'dark:aria-pressed:bg-primary/20',
        className,
      )}
      {...props}
    />
  );
}
