import { cn } from '@/_shared/lib/cn';

import { MoveResultViewSkeleton } from './move-result-view';
import { ToolbarSkeleton } from './toolbar';

interface MoveListViewSkeletonProps {
  showDescription?: boolean;
}

/**
 * MoveListView와 같은 구조·간격으로 자리를 잡는다 (App Shell에 들어가는 로딩 화면).
 * 툴바·결과는 각각 실제 컴포넌트와 같은 배치 상수·열 설정을 쓰는 스켈레톤
 */
export default function MoveListViewSkeleton({
  showDescription = true,
}: MoveListViewSkeletonProps) {
  return (
    <div className={cn('flex flex-col gap-y-3 md:gap-y-6')}>
      <span role="status" className={cn('sr-only')}>
        기술 목록을 불러오는 중
      </span>
      <ToolbarSkeleton />
      <MoveResultViewSkeleton showDescription={showDescription} />
    </div>
  );
}
