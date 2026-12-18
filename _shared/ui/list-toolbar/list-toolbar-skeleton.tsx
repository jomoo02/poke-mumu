import { cn } from '@/_shared/lib/cn';
import { Skeleton } from '@/_shared/ui/skeleton';

import { SEARCH_SIZE_CLASS_NAME } from './list-toolbar-layout';

// 툴바 스켈레톤 부품: 실제 부품과 같은 크기 상수를 써서, 쓰는 쪽은 같은 Root·자리 부품 안에 조립만 한다

// 검색창 자리. className은 ListToolbarSearch에 준 것과 같은 값을 넘긴다 (크기를 바꾼 페이지)
export function ListToolbarSearchSkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <Skeleton
      className={cn(SEARCH_SIZE_CLASS_NAME, 'rounded-4xl', className)}
    />
  );
}
