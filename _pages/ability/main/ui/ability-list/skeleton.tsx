import { SkeletonLine } from '@/_shared/ui/skeleton';

interface AbilityListSkeletonProps {
  count: number;
}

// AbilityCard와 같은 카드 모양·높이·간격으로 자리를 잡는다
// [이름]
// [보조 이름]
// [설명 두 줄 자리]
export default function AbilityListSkeleton({
  count,
}: AbilityListSkeletonProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <li
          key={index}
          className="flex h-full flex-col gap-y-1.5 px-5 py-4.5 rounded-3xl bg-card border"
        >
          <div className="flex flex-col gap-y-0.5">
            <div className="text-base">
              <SkeletonLine className="w-24" />
            </div>
            <div className="text-sm">
              <SkeletonLine className="w-36" />
            </div>
          </div>
          {/* 설명 자리 (카드와 같이 sm 이상만 두 줄 높이). 짧은 설명이 많아 막대는 한 줄만 */}
          <div className="text-md sm:h-11">
            <SkeletonLine className="w-4/5" />
          </div>
        </li>
      ))}
    </ul>
  );
}
