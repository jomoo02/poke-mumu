import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';

import { MOVE_HUB_LINKS, PAGE_TITLE } from './config';
import HubLinkList from './ui/hub-link-list';
import LinkItem from './ui/link-item';

export { default as MoveBreadcrumb } from './ui/page-breadcrumb';

// 기술 섹션 허브 (/move). 하위 페이지로 연결만 한다. 조회가 없어 에러 경계를 두지 않는다
export default function MoveMainPage() {
  // 보이는 제목은 레이아웃의 breadcrumb (@breadcrumb/move). h1은 문서 구조·스크린리더용으로만 남긴다
  return (
    <PageLayoutContainer className="pt-0 lg:pt-0">
      <PageLayoutHeaderTitle className="sr-only">
        {PAGE_TITLE}
      </PageLayoutHeaderTitle>
      <PageLayoutSection className="mt-0">
        {/* <HubLinkList links={MOVE_HUB_LINKS} /> */}
        <LinkItem href={'/move/all'} className="text-xl font-semibold">
          모든 기술
        </LinkItem>
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}
