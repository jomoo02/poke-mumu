import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';

import { MOVE_HUB_LINKS, PAGE_TITLE } from './config';
import HubLinkList from './ui/hub-link-list';
import { LinkItem, LinkItemTitle, LinkItemDescription } from './ui/link-item';

export { default as MoveBreadcrumb } from './ui/page-breadcrumb';

// 기술 섹션 허브 (/move). 하위 페이지로 연결만 한다. 조회가 없어 에러 경계를 두지 않는다
export default function MoveMainPage() {
  return (
    <PageLayoutContainer>
      <PageLayoutHeaderTitle>{PAGE_TITLE}</PageLayoutHeaderTitle>
      <PageLayoutSection className="mt-0">
        {/* <HubLinkList links={MOVE_HUB_LINKS} /> */}
        <div className="grid sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          <LinkItem href={'/move/all'}>
            <LinkItemTitle>모든 기술</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move/game'}>
            <LinkItemTitle>게임별 기술</LinkItemTitle>
          </LinkItem>
        </div>
        {/* <div className="w-full h-px bg-border" />

        <h2 className="text-lg font-semibold">게임별 기술 목록</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          <LinkItem href={'/move/game/1'}>
            <LinkItemTitle>LEGENDS Z-A</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move/game/1'}>
            <LinkItemTitle>스칼렛·바이올렛</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move/game/1'}>
            <LinkItemTitle>LEGENDS 아르세우스</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move/game/1'}>
            <LinkItemTitle>브릴리언트 다이아몬드·샤이닝 펄</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move/game/1'}>
            <LinkItemTitle>소드·실드</LinkItemTitle>
          </LinkItem>
          <LinkItem href={'/move/game/1'}>
            <LinkItemTitle>레츠고 피카츄·레츠고 이브이</LinkItemTitle>
          </LinkItem>
        </div> */}
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}
