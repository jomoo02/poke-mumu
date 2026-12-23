import { HouseIcon, PillIcon } from 'lucide-react';
import Link from 'next/link';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/_shared/ui/breadcrumb';

// 배틀 밖에서 효과가 있는 특성: [홈 › 특성 › 배틀 밖에서 효과가 있는 특성]. 섹션 아이콘은 사이드바와 같다
export default function Page() {
  return (
    <Breadcrumb className="min-w-0">
      {/* 좁은 화면에서는 말줄임 대신 줄바꿈 (2~3줄 허용) */}
      <BreadcrumbList>
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink
            render={<Link href="/" />}
            className="flex items-center gap-x-1.5"
          >
            <HouseIcon className="size-4" />홈
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink
            render={<Link href="/ability" />}
            className="flex items-center gap-x-1.5"
          >
            <PillIcon className="size-4" />
            특성
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage>배틀 밖에서 효과가 있는 특성</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
