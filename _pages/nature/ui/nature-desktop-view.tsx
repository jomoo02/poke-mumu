import { cn } from '@/_shared/lib/cn';
import { PageLayoutSectionTitle } from '@/_shared/ui/page-layout';

import NatureNameTable from './nature-name-table';
import NatureStatGrid from './nature-stat-grid';

// 데스크탑(md 이상): 능력치 격자와 언어별 이름 표를 위아래로 모두 보여 준다.
// 최대 폭은 내용에 맞춰 섹션마다 따로 둔다: 6열 격자는 넓게, 짧은 글자 3열인 이름 표는 좁게
export default function NatureDesktopView({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={cn('flex w-full flex-col gap-y-12', className)}>
      <section
        aria-labelledby="nature-stat-title"
        className="flex max-w-3xl flex-col gap-y-4"
      >
        <PageLayoutSectionTitle id="nature-stat-title">
          능력치 보정
        </PageLayoutSectionTitle>
        <NatureStatGrid />
      </section>
      <section
        aria-labelledby="nature-name-title"
        className="flex max-w-xl flex-col gap-y-4"
      >
        <PageLayoutSectionTitle id="nature-name-title">
          언어별 이름
        </PageLayoutSectionTitle>
        <NatureNameTable />
      </section>
    </div>
  );
}
