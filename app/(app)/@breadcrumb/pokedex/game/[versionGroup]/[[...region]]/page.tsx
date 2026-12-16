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
import {
  getAllRegionParams,
  getRegionalDex,
} from '@/views/(pokedex)/game-version-group-region/api';

// 본문 경로와 같은 정적 params. 없으면 처음 불러올 때 슬롯과 본문의 prerender가 어긋나 개발 서버에서 새로고침이 반복된다
export async function generateStaticParams() {
  return getAllRegionParams();
}

type Params = PageProps<'/pokedex/game/[versionGroup]/[[...region]]'>['params'];

// 게임의 지역 도감: [도감 › 지역도감 › 게임 › 지역 도감]. 동적 단계 이름은 본문 경로와 같게 ([versionGroup], [[...region]])
// 부모 단계는 바로 보이고 게임·지역만 뒤에 채운다
export default function Page({ params }: { params: Params }) {
  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className="flex-nowrap gap-1.5 text-sm">
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink render={<Link href="/pokedex" />}>
            도감
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="[&>svg]:size-4" />
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink render={<Link href="/pokedex/game" />}>
            지역도감
          </BreadcrumbLink>
        </BreadcrumbItem>
        <Suspense
          fallback={
            <>
              <BreadcrumbSeparator className="[&>svg]:size-4" />
              <BreadcrumbItem>
                <SkeletonLine className="w-32" />
              </BreadcrumbItem>
            </>
          }
        >
          <GameRegion params={params} />
        </Suspense>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// 본문(옛 views/(pokedex)/game-version-group-region)이 부르는 getRegionalDex를 같은 인자로 부른다 → 같은 'use cache'
// 옛 폴더라 공개 API가 없어 api를 바로 부른다. _pages로 옮길 때 그 페이지의 index.server.ts로 바꾼다
async function GameRegion({ params }: { params: Params }) {
  const { versionGroup, region } = await params;
  const dex = await getRegionalDex(versionGroup, region?.[0]);

  // 본문이 404를 내는 경우는 부모만 남긴다
  if (!dex || dex.entries.length === 0) {
    return null;
  }

  return (
    <>
      <BreadcrumbSeparator className="[&>svg]:size-4" />
      <BreadcrumbItem className="shrink-0">
        <BreadcrumbLink
          render={<Link href={`/pokedex/game/${versionGroup}`} />}
        >
          {dex.versionGroupKo}
        </BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator className="[&>svg]:size-4" />
      <BreadcrumbItem className="min-w-0">
        <BreadcrumbPage className="truncate">
          {dex.regionKo} 도감
        </BreadcrumbPage>
      </BreadcrumbItem>
    </>
  );
}
