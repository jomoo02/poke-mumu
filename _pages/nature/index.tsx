import {
  PageLayoutContainer,
  PageLayoutHeader,
  PageLayoutHeaderDescription,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';

import NatureDesktopView from './ui/nature-desktop-view';
import NatureMobileView from './ui/nature-mobile-view';

// 성격 (/nature): 능력치 표와 언어별 이름 표. md 이상은 모두 보여 주고, md 미만은 탭으로 하나씩 보여 준다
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
      <PageLayoutSection className="mt-0 md:mt-4">
        <NatureDesktopView className="max-md:hidden" />
        <NatureMobileView className="md:hidden" />
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}
