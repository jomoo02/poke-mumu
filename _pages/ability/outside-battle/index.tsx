import {
  PageLayoutContainer,
  PageLayoutHeader,
  PageLayoutHeaderDescription,
  PageLayoutHeaderTitle,
  PageLayoutSectionTitle,
} from '@/_shared/ui/page-layout';
import { Toc } from '@/_shared/ui/toc';

import { OUTSIDE_BATTLE_SECTIONS } from './config/outside-battle-sections';
import { OutsideBattleTable } from './ui/outside-battle-table';

const TOC_ITEMS = OUTSIDE_BATTLE_SECTIONS.map(({ id, title }) => ({
  id,
  label: title,
}));

// 배틀 밖 효과 (/ability/outside-battle): 묶음마다 제목 + 짧은 표(최대 672px), 오른쪽 칸에 목차(14rem).
// 다른 페이지와 같은 PageLayoutContainer 안을 본문 | 목차 두 칸으로 나눈다: 시작 위치가 같고 서로 겹치지 않는다.
// 칸 사이 12px(gap-x-3)은 표의 호버 배경이 옆으로 나오는 폭(-mx-3)이다.
// 컨테이너 안쪽 폭이 908px(본문 672 + 간격 12 + 목차 224) 미만이면 목차를 숨기고 한 칸으로 둔다
// 레이아웃 규칙: docs/decisions/2026-12-23-narrow-content-layout.md
// 조회가 없는 고정 데이터라 에러 경계를 두지 않는다
export default function AbilityOutsideBattlePage() {
  return (
    <PageLayoutContainer className="@container">
      <div className="grid grid-cols-1 gap-x-3 @min-[908px]:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="flex w-full min-w-0 max-w-2xl flex-col gap-y-10">
          <PageLayoutHeader>
            <PageLayoutHeaderTitle>배틀 밖 효과</PageLayoutHeaderTitle>
            <PageLayoutHeaderDescription className="text-foreground">
              특성을 가진 포켓몬이 선두에 있으면 적용된다. 알 부화, 픽업,
              꿀모으기는 파티 어디에 있어도 적용된다.
            </PageLayoutHeaderDescription>
          </PageLayoutHeader>
          <div className="flex flex-col gap-y-12">
            {OUTSIDE_BATTLE_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="flex flex-col gap-y-2"
              >
                <PageLayoutSectionTitle id={`${section.id}-title`}>
                  {section.title}
                </PageLayoutSectionTitle>
                {section.description && (
                  <p className="break-keep">{section.description}</p>
                )}
                <OutsideBattleTable abilities={section.abilities} />
              </section>
            ))}
          </div>
        </div>
        <aside className="hidden @min-[908px]:block">
          {/* top은 목차의 처음 위치와 같게 둔다: 스크롤해도 움직이지 않는다. PageLayoutContainer의 pt-6이 바뀌면 함께 바꾼다
              - 1280 이상: 헤더 높이 + pt-6(1.5rem)
              - 1280 미만: 헤더 높이 + 헤더 밑줄(1px) + 함께 스크롤되는 브레드크럼(2rem) + pt-6(1.5rem) */}
          <Toc
            items={TOC_ITEMS}
            className="top-[calc(var(--header-height)+1px+3.5rem)] xl:top-[calc(var(--header-height)+1.5rem)] pt-0 xl:pt-0"
          />
        </aside>
      </div>
    </PageLayoutContainer>
  );
}
