import type { ComponentProps } from 'react';

import { cn } from '@/_shared/lib/cn';

/**
 * 모바일 정렬 줄 (컴파운드 Root). 표가 보이는 lg 이상은 표 머리글로 정렬해서 숨는다.
 *   <SortBar>
 *     <SortKeySelect />     [⇅ 도감번호]
 *     <SortOrderToggle />   [오름차순 | 내림차순]
 *   </SortBar>
 * ListToolbar 안에서는 칩 줄 뒤에 넣는다: 한 줄 전체를 쓰는 맨 끝 줄(목록 바로 위)이 되고,
 * 화면 순서와 키보드·스크린리더 순서가 같아진다 (CSS order로 옮기지 않는다)
 */
function SortBar({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="group"
      aria-label="정렬"
      data-slot="sort-bar"
      className={cn(
        'flex h-10 min-w-0 basis-full items-center justify-between gap-3 lg:hidden',
        className,
      )}
      {...props}
    />
  );
}

export { SortBar };
