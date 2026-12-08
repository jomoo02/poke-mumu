import Link from 'next/link';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/_shared/ui/breadcrumb';

import { PAGE_TITLE } from '../config';

// 모든 기술 경로: [기술 > 모든 기술]. 제목 자리를 대신하므로 글자를 키운다 (h1은 페이지에 sr-only로 남는다)
// @breadcrumb 슬롯(app/(app)/@breadcrumb/move/all)이 그린다
export default function MoveAllBreadcrumb() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/move" />}>기술</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{PAGE_TITLE}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
