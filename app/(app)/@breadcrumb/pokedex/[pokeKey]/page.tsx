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
import { getPokeDetail } from '@/app/pages/(pokedex)/pokeKey/api/detail';

type Params = PageProps<'/pokedex/[pokeKey]'>['params'];

// 포켓몬 상세: [도감 › 이름]. 동적 단계 이름은 본문 경로(app/(app)/(pokedex)/pokedex/(detail)/[pokeKey])와 같게 둔다
// 같은 단계의 정적 경로(national, game …)는 각자 슬롯 파일이 있어 이 파일보다 먼저 맞는다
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
        <BreadcrumbItem className="min-w-0">
          <Suspense fallback={<SkeletonLine className="w-16" />}>
            <PokeName params={params} />
          </Suspense>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// 본문(옛 app/pages/(pokedex)/pokeKey)이 부르는 getPokeDetail을 같은 인자로 부른다 → 같은 'use cache'
// 옛 폴더라 공개 API가 없어 api를 바로 부른다. _pages로 옮길 때 그 페이지의 index.server.ts로 바꾼다
async function PokeName({ params }: { params: Params }) {
  const { pokeKey } = await params;
  const poke = await getPokeDetail(pokeKey);

  if (!poke) {
    return null;
  }

  return <BreadcrumbPage className="truncate">{poke.nameKo}</BreadcrumbPage>;
}
