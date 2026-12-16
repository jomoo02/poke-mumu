import Link from 'next/link';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/_shared/ui/breadcrumb';

// 모든 기술: [기술 › 모든 기술]
export default function Page() {
  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className="flex-nowrap gap-1.5 text-sm">
        <BreadcrumbItem className="shrink-0">
          <BreadcrumbLink render={<Link href="/move" />}>기술</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className="[&>svg]:size-4" />
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage className="truncate">모든 기술</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
