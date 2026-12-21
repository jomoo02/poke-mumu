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
      {/* 한 줄 고정: 좁은 화면에서 마지막 단계(현재 페이지)만 말줄임 */}
      <BreadcrumbList className="flex-nowrap">
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink
            render={<Link href="/" />}
            className="flex items-center gap-x-2.5"
          >
            <HouseIcon className="size-4" />홈
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink
            render={<Link href="/ability" />}
            className="flex items-center gap-x-2.5"
          >
            <PillIcon className="size-4" />
            특성
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage className="truncate">
            배틀 밖에서 효과가 있는 특성
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
