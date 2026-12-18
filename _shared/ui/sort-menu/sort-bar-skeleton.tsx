import { cn } from '@/_shared/lib/cn';
import { Skeleton } from '@/_shared/ui/skeleton';

// 정렬 줄 자리 (SortBar와 같은 높이·구간): 기준 버튼 알약 · 방향 2칸 알약 (둘 다 40px)
export function SortBarSkeleton() {
  return (
    <div
      aria-hidden
      className={cn(
        'flex h-10 min-w-0 basis-full items-center justify-between gap-3 lg:hidden',
      )}
    >
      <Skeleton className={cn('h-10 w-27 rounded-4xl')} />
      <Skeleton className={cn('h-10 w-38.5 rounded-4xl')} />
    </div>
  );
}
