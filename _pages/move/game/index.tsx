import { Fragment } from 'react';

import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
  PageLayoutSectionTitle,
} from '@/_shared/ui/page-layout';
import { getAllVersionGroups } from '@/_entities/version-group/index.server';

import { PAGE_TITLE, EXCLUDED_SERIES } from './config';
import { getMoveGameHref, groupGamesByGeneration } from './model/game-group';
import GameLink from './ui/game-link';

// 게임 고르기 (/move/game). 세대별로 묶은 게임을 최신 순서로 보여 주고 /move/game/[versionGroup]로 보낸다
export default async function MoveGamePage() {
  const groups = groupGamesByGeneration(
    await getAllVersionGroups(),
    EXCLUDED_SERIES,
  );

  return (
    <PageLayoutContainer className="gap-0">
      <PageLayoutHeaderTitle>{PAGE_TITLE}</PageLayoutHeaderTitle>
      <PageLayoutSection className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
        {groups.map(({ generation, games }) => (
          <Fragment key={generation}>
            {games.map((game) => (
              <GameLink
                key={game.identifier}
                href={getMoveGameHref(game.identifier)}
                name={game.nameKo}
              />
            ))}
          </Fragment>
        ))}
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}

export { default as MoveGameMovePage } from './ui/game-move-page';
