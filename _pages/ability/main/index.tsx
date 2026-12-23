import Link from 'next/link';

import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
  PageLayoutSectionTitle,
} from '@/_shared/ui/page-layout';

// 특성 섹션 허브 (/ability). 하위 페이지로 연결만 한다. 조회가 없어 에러 경계를 두지 않는다
// 지금은 모양 없이 링크만 둔다 (나중에 다듬는다)
export default function AbilityMainPage() {
  return (
    <PageLayoutContainer>
      <PageLayoutHeaderTitle>특성</PageLayoutHeaderTitle>
      <PageLayoutSection className="mt-0">
        <section
          aria-labelledby="ability-list"
          className="flex flex-col gap-y-2"
        >
          <PageLayoutSectionTitle id="ability-list">
            목록
          </PageLayoutSectionTitle>
          <ul>
            <li>
              <Link href="/ability/all">모든 특성</Link>
            </li>
            <li>
              <Link href="/ability/outside-battle">
                배틀 밖에서 효과가 있는 특성
              </Link>
            </li>
          </ul>
        </section>
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}
