import Link from 'next/link';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/_shared/ui/breadcrumb';

// 전국도감 종족값: [도감 › 전국도감 종족값]
export default function Page() {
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
          <BreadcrumbPage className="truncate">전국도감 종족값</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
