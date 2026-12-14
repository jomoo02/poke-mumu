import { useId, type ReactNode } from 'react';

import { cn } from '@/_shared/lib/cn';

interface FilterSectionProps {
  // 섹션 제목 ('타입'). 고른 개수가 있으면 '타입 (2)'
  title: string;
  count?: number;
  children: ReactNode;
}

/**
 * 통합 필터 안 섹션 하나 (아코디언 없이 모두 펼친다). 섹션 사이는 구분선:
 * 위 섹션과 16px · 선 · 24px (선 아래 16px + 섹션 위 여백 8px)
 */
export function FilterSection({
  title,
  count = 0,
  children,
}: FilterSectionProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      data-slot="filter-section"
      className={cn(
        'flex flex-col gap-4 py-2 first:pt-0',
        'not-first:mt-4 not-first:border-t not-first:border-border not-first:pt-6',
      )}
    >
      <h3 id={titleId} className="text-base font-semibold">
        {count > 0 ? `${title} (${count})` : title}
      </h3>
      {children}
    </section>
  );
}
