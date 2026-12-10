import { Suspense } from 'react';

import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';
import { TypeIconPreload } from '@/_entities/type';
import { getAllType } from '@/_entities/type/index.server';
import { DamageClassIconPreload } from '@/_entities/damage-class';
import { getAllDamageClass } from '@/_entities/damage-class/index.server';

import { getListMoves } from './api/move';
import { PAGE_TITLE } from './config';
import { toMoveFilterOptions } from './model/filter/filter-option';
import { FilterOptionsProvider } from './model/filter/filter-options-context';
import PageView from './ui/page-view';
import PageViewSkeleton from './ui/page-view-skeleton';

export { default as MoveAllBreadcrumb } from './ui/page-breadcrumb';

export default function MoveAllPage() {
  // 제목은 h1로 보인다 (breadcrumb는 끔: 레이아웃의 @breadcrumb 슬롯을 그리지 않는다)
  // md 미만 아래 여백 80: 목록 끝에서 페이지 번호 줄이 맨 위로 버튼(아래 19 + 높이 44)보다 위에 놓이게
  return (
    <PageLayoutContainer className="pb-20 md:pb-8 lg:pb-12">
      <TypeIconPreload />
      <DamageClassIconPreload />
      <PageLayoutHeaderTitle>{PAGE_TITLE}</PageLayoutHeaderTitle>
      <Suspense
        fallback={
          <PageLayoutSection className="mt-0">
            <PageViewSkeleton />
          </PageLayoutSection>
        }
      >
        <MoveAllContent />
      </Suspense>
    </PageLayoutContainer>
  );
}

async function MoveAllContent() {
  const [moves, types, damageClasses] = await Promise.all([
    getListMoves(),
    getAllType(),
    getAllDamageClass(),
  ]);

  return (
    <PageLayoutSection className="mt-0">
      <FilterOptionsProvider
        options={toMoveFilterOptions(types, damageClasses)}
      >
        <Suspense fallback={<PageViewSkeleton />}>
          <PageView moves={moves} />
        </Suspense>
      </FilterOptionsProvider>
    </PageLayoutSection>
  );
}
