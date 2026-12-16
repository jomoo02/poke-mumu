import Link from 'next/link';
import { Suspense } from 'react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/_shared/ui/breadcrumb';
import { SkeletonLine } from '@/_shared/ui/skeleton';
import { isMoveListSeries } from '@/_entities/version-group';
import { getVersionGroup } from '@/_entities/version-group/index.server';

type Params = PageProps<'/move/game/[versionGroup]'>['params'];

// 게임 하나의 기술 목록: [기술 › 게임별 기술 › 게임 이름]. 동적 단계 이름은 본문 경로와 같게 ([versionGroup])
// 부모 단계는 바로 보이고 게임 이름만 뒤에 채운다
export default function Page({ params }: { params: Params }) {
  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className="flex-nowrap gap-1.5 text-sm">
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink render={<Link href="/move" />}>기술</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="[&>svg]:size-4" />
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink render={<Link href="/move/game" />}>
            게임별 기술
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="[&>svg]:size-4" />
        <BreadcrumbItem className="min-w-0">
          <Suspense fallback={<SkeletonLine className="w-24" />}>
            <GameName params={params} />
          </Suspense>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// 본문(_pages/move-game/version-group)이 부르는 getVersionGroup을 같은 인자로 부른다 → 같은 'use cache'
async function GameName({ params }: { params: Params }) {
  const { versionGroup } = await params;
  const game = await getVersionGroup(versionGroup);

  // 본문이 404를 내는 경우(없는 게임, 게임별 기술에서 뺀 계열)는 부모만 남긴다
  if (!game || !isMoveListSeries(game.series)) {
    return null;
  }

  return <BreadcrumbPage className="truncate">{game.nameKo}</BreadcrumbPage>;
}
