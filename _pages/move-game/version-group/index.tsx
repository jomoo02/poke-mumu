import { Suspense } from 'react';
import { notFound } from 'next/navigation';

import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';
import { SkeletonLine } from '@/_shared/ui/skeleton';
import { isMoveListSeries } from '@/_entities/version-group';
import { getVersionGroup } from '@/_entities/version-group/index.server';
import { TypeIconPreload } from '@/_entities/type';
import { getAllType } from '@/_entities/type/index.server';
import { DamageClassIconPreload } from '@/_entities/damage-class';
import { getAllDamageClass } from '@/_entities/damage-class/index.server';
import { toMoveFilterOptions } from '@/_entities/move';

import { getGameDebutMoveIds, getGameMoves } from './api/game-move';
import { FilterOptionsProvider } from './model/filter';
import { getNewMoveIds } from './model/new-move';
import PageView from './ui/page-view';
import PageViewSkeleton from './ui/page-view-skeleton';

interface MoveGameMovePageProps {
  params: Promise<{ versionGroup: string }>;
}

// 게임 하나의 기술 목록 (/move/game/[versionGroup]). 뼈대는 /move/all과 같고 '이 게임에서 처음 등장' 토글이 더 있다
export default function MoveGameMovePage({ params }: MoveGameMovePageProps) {
  return (
    <PageLayoutContainer>
      <TypeIconPreload />
      <DamageClassIconPreload />
      <Suspense
        fallback={
          <>
            {/* 제목(h1 text-2xl)과 같은 줄 높이: SkeletonLine은 부모 글자 크기의 한 줄(h-lh)을 차지한다 */}
            <div className="text-2xl">
              <SkeletonLine className="w-48" />
            </div>
            <PageLayoutSection className="mt-0">
              <PageViewSkeleton />
            </PageLayoutSection>
          </>
        }
      >
        {params.then(({ versionGroup }) => (
          <MoveGameMoveContent identifier={versionGroup} />
        ))}
      </Suspense>
    </PageLayoutContainer>
  );
}

async function MoveGameMoveContent({ identifier }: { identifier: string }) {
  const game = await getVersionGroup(identifier);

  // 없는 게임, 게임별 기술에서 뺀 계열(챔피언스·아르세우스·Z-A)은 404
  if (!game || !isMoveListSeries(game.series)) {
    notFound();
  }

  const [moves, debutMoveIds, types, damageClasses] = await Promise.all([
    getGameMoves(game.id),
    getGameDebutMoveIds(game.id),
    getAllType(),
    getAllDamageClass(),
  ]);

  // '이 게임에서 처음 등장' 토글 (Z기술·다이맥스기술은 뺀다. 없거나 전부 새 기술이면 토글이 없다)
  const newMoveIds = getNewMoveIds(moves, debutMoveIds);

  return (
    <>
      <PageLayoutHeaderTitle>{game.nameKo} 기술</PageLayoutHeaderTitle>
      <PageLayoutSection className="mt-0">
        <FilterOptionsProvider
          options={toMoveFilterOptions(types, damageClasses)}
        >
          <Suspense fallback={<PageViewSkeleton />}>
            <PageView moves={moves} newMoveIds={newMoveIds} />
          </Suspense>
        </FilterOptionsProvider>
      </PageLayoutSection>
    </>
  );
}
