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
import { getAbilityDetail } from '@/_entities/ability/index.server';

type Params = PageProps<'/ability/[identifier]'>['params'];

// 특성 상세: [특성 › 이름]. 동적 단계 이름은 본문 경로(app/(app)/(ability)/ability/[identifier])와 같게 둔다
// "특성 ›"은 바로 보이고 이름만 뒤에 채운다
export default function Page({ params }: { params: Params }) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink render={<Link href="/ability" />}>
            특성
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="[&>svg]:size-4" />
        <BreadcrumbItem>
          <Suspense fallback={<SkeletonLine className="w-16" />}>
            <AbilityName params={params} />
          </Suspense>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// 본문(_pages/ability/detail)이 부르는 함수를 같은 인자로 부른다 → 'use cache'를 함께 써 DB를 다시 부르지 않는다
async function AbilityName({ params }: { params: Params }) {
  const { identifier } = await params;
  const ability = await getAbilityDetail(identifier);

  // 없는 특성은 본문이 notFound를 낸다. 막대에는 부모만 남긴다
  if (!ability) {
    return null;
  }

  return <BreadcrumbPage className="truncate">{ability.nameKo}</BreadcrumbPage>;
}
