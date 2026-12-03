import { CheckIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';
import { Button } from '@/_shared/ui/button';

interface FilterTileProps extends Omit<
  ComponentProps<'button'>,
  'onClick' | 'children'
> {
  pressed: boolean;
  onPressedChange: () => void;
  label: string;
  icon: ReactNode;
}

// 타일 묶음. 기본 한 줄 4개, 줄 수는 className(grid-cols-N)으로 바꾼다
export function FilterTileGrid({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="group"
      className={cn('grid grid-cols-4 gap-1.5', className)}
      {...props}
    />
  );
}

// 선택지 타일 [아이콘 / 이름]. 고르면 아이콘 오른쪽 위에 ✓ 배지
export function FilterTile({
  pressed,
  onPressedChange,
  label,
  icon,
  className,
  ...props
}: FilterTileProps) {
  return (
    <Button
      variant="ghost"
      aria-pressed={pressed}
      onClick={onPressedChange}
      className={cn(
        'cursor-pointer font-medium text-foreground transition-none active:not-aria-[haspopup]:translate-y-0',
        'hover:bg-input/30 aria-pressed:bg-primary/7 dark:hover:bg-input/40 dark:aria-pressed:bg-primary/20',
        'flex aspect-square max-h-20 h-full w-full min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl px-0',
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 max-w-full flex-col items-center gap-1.5">
        {/* ring은 고른 타일 배경과 같은 색으로 배지를 아이콘과 떼어 보이게 한다 */}
        <span className="relative flex">
          {icon}
          {pressed && (
            <span
              aria-hidden
              className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-accent"
            >
              <CheckIcon className="size-2.5" strokeWidth={3.5} />
            </span>
          )}
        </span>
        <span className="max-w-full truncate">{label}</span>
      </span>
    </Button>
  );
}
