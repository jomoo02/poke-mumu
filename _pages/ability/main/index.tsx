import { getAbility } from '@/_entities/ability/index.server';

import { PREVIEW_ABILITY_IDENTIFIERS } from './config';
import { AbilityPreview } from './ui/ability-preview';
import { HubCard } from './ui/hub-card';
import { PreviewPhoto } from './ui/preview-photo';

// 특성 섹션 허브 (/ability). 하위 페이지마다 실제 내용을 조금 보여 주는 카드를 둔다
// 조회는 미리보기의 특성 이름·설명뿐이고 캐시되어 빌드 때 페이지에 담기므로 로딩 화면과 에러 경계를 두지 않는다
export default async function AbilityMainPage() {
  const abilities = await Promise.all(
    PREVIEW_ABILITY_IDENTIFIERS.map((identifier) => getAbility(identifier)),
  );

  return (
    <div className="page-container">
      <h1 className="page-title">특성</h1>
      {/* 열은 모든 특성(/ability/all)의 카드 목록과 같다: 1열 → sm 2열 → lg 3열 */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <li>
          <HubCard
            href="/ability/all"
            title="모든 특성"
            description="이름으로 찾아보는 포켓몬 특성 전체 목록"
          >
            <AbilityPreview
              abilities={abilities.filter((ability) => ability !== null)}
            />
          </HubCard>
        </li>
        <li>
          <HubCard
            href="/ability/outside-battle"
            title="배틀 밖에서 효과가 있는 특성"
            description="알 부화, 도구, 낚시 등에 영향을 주는 특성"
          >
            <PreviewPhoto name="ability-outside-battle" />
          </HubCard>
        </li>
      </ul>
    </div>
  );
}
