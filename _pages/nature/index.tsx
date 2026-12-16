import { Suspense } from 'react';

import {
  PageLayoutContainer,
  PageLayoutHeader,
  PageLayoutHeaderDescription,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';

import PageView from './ui/page-view';
import PageViewSkeleton from './ui/page-view-skeleton';

export default function NaturePage() {
  const description1 =
    '포켓몬 능력치에 영향을 미치는 요소로, 총 25가지의 성격 (상승 1.1배, 하락 0.9배)';

  return (
    <PageLayoutContainer>
      <PageLayoutHeader>
        <PageLayoutHeaderTitle>성격</PageLayoutHeaderTitle>
        <PageLayoutHeaderDescription>
          {description1}
        </PageLayoutHeaderDescription>
      </PageLayoutHeader>
      <PageLayoutSection className="mt-0">
        {/* PageView는 URL(?search=)을 읽어 링크마다 다르므로 경계 뒤로 미룬다 */}
        <Suspense fallback={<PageViewSkeleton />}>
          <PageView />
        </Suspense>
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}
