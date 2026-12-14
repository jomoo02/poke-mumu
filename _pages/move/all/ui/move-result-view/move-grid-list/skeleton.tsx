import { Skeleton, SkeletonLine } from '@/_shared/ui/skeleton';

import {
  MOVE_CARD_FRAME_CLASS_NAME,
  MOVE_GRID_LIST_CLASS_NAME,
} from './move-grid-list-layout';

interface MoveGridListSkeletonProps {
  count: number;
}

// MoveCard와 같은 카드 틀·글꼴 크기·간격으로 자리를 잡는다: 이름 ···· [아이콘][아이콘] / 수치 셋 / 설명 두 줄
export default function MoveGridListSkeleton({
  count,
}: MoveGridListSkeletonProps) {
  return (
    <ul aria-hidden className={MOVE_GRID_LIST_CLASS_NAME}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className={MOVE_CARD_FRAME_CLASS_NAME}>
          <div className="flex gap-3.5">
            <div className="flex flex-1 items-center text-base">
              <SkeletonLine className="w-24" />
            </div>
            {/* 타입·분류 아이콘 size-7 둘 */}
            <div className="flex shrink-0 gap-1">
              <Skeleton className="size-7 rounded-sm" />
              <Skeleton className="size-7 rounded-sm" />
            </div>
          </div>
          {/* 수치 줄: '위력 40' 셋 */}
          <div className="flex items-center gap-x-3.5 text-md">
            {Array.from({ length: 3 }, (_, statIndex) => (
              <SkeletonLine key={statIndex} className="w-14" />
            ))}
          </div>
          {/* 설명 두 줄 자리 (MoveCard의 pt-1 + 두 줄 22 × 2 = h-12) */}
          <div className="flex h-12 max-w-[92%] flex-col pt-1 text-md">
            <SkeletonLine className="w-full" />
            <SkeletonLine className="w-3/5" />
          </div>
        </li>
      ))}
    </ul>
  );
}
