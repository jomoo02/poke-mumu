import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';

import { PAGE_TITLE } from './config';
import { LinkItem, LinkItemTitle } from './ui/link-item';

export { default as MoveBreadcrumb } from './ui/page-breadcrumb';

// 기술 섹션 허브 (/move). 하위 페이지로 연결만 한다. 조회가 없어 에러 경계를 두지 않는다
// 한 줄 링크 격자. 만들 예정인 페이지는 비활성 링크로 자리를 둔다 (출시 전, 이 섹션에서 모두 만든다)
export default function MoveMainPage() {
  return (
    <PageLayoutContainer>
      <PageLayoutHeaderTitle>{PAGE_TITLE}</PageLayoutHeaderTitle>
      <PageLayoutSection className="mt-0">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <LinkItem href={'/move/all'}>
            <LinkItemTitle>모든 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move/game'}>
            <LinkItemTitle>게임별 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>언어별 이름</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>기술 변경 사항</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>기술 머신</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>NPC 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>성질별 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move'} disabled>
            <LinkItemTitle>특별한 기술</LinkItemTitle>
          </LinkItem>
        </div>
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}
