import { Fragment } from 'react';

import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';
import { MOVE_LIST_EXCLUDED_SERIES } from '@/_entities/version-group';
import { getAllVersionGroups } from '@/_entities/version-group/index.server';

import { PAGE_TITLE } from './config';
import { groupGamesByGeneration } from './model/game-group';
import GameGroupCard from './ui/game-group-card';

// 게임 고르기 (/move/game). 세대별로 묶은 게임을 최신 순서로 보여 주고 /move/game/[versionGroup]로 보낸다
export default async function MoveGamePage() {
  const groups = groupGamesByGeneration(
    await getAllVersionGroups(),
    MOVE_LIST_EXCLUDED_SERIES,
  );

  return (
    <PageLayoutContainer className="gap-0">
      <PageLayoutHeaderTitle>{PAGE_TITLE}</PageLayoutHeaderTitle>
      <PageLayoutSection className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {groups.map((gameGroup, index) => (
          <Fragment key={gameGroup.generation}>
            {index > 0 && (
              <div className="bg-border w-full h-px my-3 sm:hidden" />
            )}
            <GameGroupCard gameGroup={gameGroup} />
          </Fragment>
        ))}
      </PageLayoutSection>
    </PageLayoutContainer>
  );
}
