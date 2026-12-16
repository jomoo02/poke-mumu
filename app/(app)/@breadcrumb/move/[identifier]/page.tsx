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
import { getRecentMoveByIdentifier } from '@/entities/move/api';

type Params = PageProps<'/move/[identifier]'>['params'];

// 기술 상세: [기술 › 이름]. 동적 단계 이름은 본문 경로(app/(app)/(move)/move/[identifier])와 같게 둔다
// "기술 ›"은 바로 보이고 이름만 뒤에 채운다
export default function Page({ params }: { params: Params }) {
  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className="flex-nowrap gap-1.5 text-sm">
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink render={<Link href="/move" />}>기술</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="[&>svg]:size-4" />
        <BreadcrumbItem className="min-w-0">
          <Suspense fallback={<SkeletonLine className="w-16" />}>
            <MoveName params={params} />
          </Suspense>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// 본문(옛 views/move-identifier)이 부르는 getRecentMoveByIdentifier를 같은 인자로 부른다 → 같은 'use cache'
// 기술 상세를 _pages로 옮기면 여기도 그 페이지가 부르는 함수로 바꾼다
async function MoveName({ params }: { params: Params }) {
  const { identifier } = await params;
  const move = await getRecentMoveByIdentifier(identifier);

  if (!move) {
    return null;
  }

  return <BreadcrumbPage className="truncate">{move.nameKo}</BreadcrumbPage>;
}
