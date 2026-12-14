import type { ComponentProps, ReactNode } from 'react';
import { SearchIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';

/**
 * 목록 결과 0개 안내 (컴파운드). 흔한 빈 결과 패턴으로 가운데에 아이콘 · 제목 · 한 줄 안내 · 초기화를 둔다.
 * 문구는 쓰는 쪽이 적는다 (원인별 문구·버튼은 두지 않는다. 결정 2026-11-11).
 * 간격: 아이콘 아래·초기화 위 12px, 제목·한 줄 안내는 붙인다 (각 부품이 가진다).
 * 카드 목록과 표(empty)에 함께 쓰도록 페이지에서 한 번 조립해 둔다
 */
export function ListResultEmpty({
  className,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      data-slot="list-result-empty"
      className={cn('flex flex-col items-center py-12', className)}
      {...props}
    />
  );
}

interface ListResultEmptyIconProps {
  // 아이콘 (기본: 돋보기)
  children?: ReactNode;
}

export function ListResultEmptyIcon({ children }: ListResultEmptyIconProps) {
  return (
    <div
      data-slot="list-result-empty-icon"
      className="mb-3 flex size-12 items-center justify-center rounded-lg bg-muted"
    >
      {children ?? (
        <SearchIcon className="size-6 text-foreground/50 dark:text-foreground/70" />
      )}
    </div>
  );
}

export function ListResultEmptyTitle({
  className,
  ...props
}: ComponentProps<'p'>) {
  return (
    <p
      data-slot="list-result-empty-title"
      className={cn('text-lg font-medium', className)}
      {...props}
    />
  );
}

// 제목 바로 아래 한 줄 (제목과 붙여 둔다)
export function ListResultEmptyDescription({
  className,
  ...props
}: ComponentProps<'p'>) {
  return (
    <p
      data-slot="list-result-empty-description"
      className={cn('text-md text-foreground/70', className)}
      {...props}
    />
  );
}
