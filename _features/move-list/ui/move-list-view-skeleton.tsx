import { cn } from '@/_shared/lib/cn';
import { ListToolbarSkeleton } from '@/_shared/ui/list-toolbar';

import { MoveResultViewSkeleton } from './move-result-view';
// 필터 그룹 수만 (훅이 없는 파일에서 읽는다: 서버에서 그리는 로딩 화면)
import { MOVE_FILTER_GROUPS } from '../model/filter/filter-option';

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
      <ListToolbarSkeleton filterGroupCount={MOVE_FILTER_GROUPS.length} />
      <MoveResultViewSkeleton showDescription={showDescription} />
    </div>
  );
}
