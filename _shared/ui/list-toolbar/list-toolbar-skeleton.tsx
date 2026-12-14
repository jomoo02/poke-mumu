import { cn } from '@/_shared/lib/cn';
import { Skeleton, SkeletonLine } from '@/_shared/ui/skeleton';

import {
  COUNT_CLASS_NAME,
  SEARCH_SIZE_CLASS_NAME,
} from './list-toolbar-layout';

// 툴바 스켈레톤 부품: 실제 부품과 같은 크기 상수를 써서, 쓰는 쪽은 같은 Root·자리 부품 안에 조립만 한다

// 검색창 자리
export function ListToolbarSearchSkeleton() {
  return <Skeleton className={cn(SEARCH_SIZE_CLASS_NAME, 'rounded-4xl')} />;
}

// 개수 자리: md 미만 한 줄, md 이상 두 줄 오른쪽 정렬 (ListToolbarCount와 같은 모양)
export function ListToolbarCountSkeleton() {
  return (
    <div
      className={cn(
        COUNT_CLASS_NAME,
        'flex gap-1 md:flex-col md:items-end md:gap-0',
      )}
    >
      <SkeletonLine className={cn('w-8')} />
      <SkeletonLine className={cn('w-12')} />
    </div>
  );
}

// 정렬 버튼 자리: 정렬 트리거 높이 (34px)
export function ListToolbarSortSkeleton() {
  return (
    <div className={cn('flex h-8.5 items-center text-sm')}>
      <SkeletonLine className={cn('w-16')} />
    </div>
  );
}
