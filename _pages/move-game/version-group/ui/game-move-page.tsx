import { Suspense } from 'react';
import { notFound } from 'next/navigation';

import {
  PageLayoutContainer,
  PageLayoutHeaderTitle,
  PageLayoutSection,
} from '@/_shared/ui/page-layout';
import { SkeletonLine } from '@/_shared/ui/skeleton';
import {
  FilterOptionsProvider,
  MoveListView,
  MoveListViewSkeleton,
  toMoveFilterOptions,
} from '@/_features/move-list';
import { isMoveListSeries } from '@/_entities/version-group';
import { getVersionGroup } from '@/_entities/version-group/index.server';
import { TypeIconPreload } from '@/_entities/type';
import { getAllType } from '@/_entities/type/index.server';
import { DamageClassIconPreload } from '@/_entities/damage-class';
import { getAllDamageClass } from '@/_entities/damage-class/index.server';

import { getGameDebutMoveIds, getGameMoves } from '../api/game-move';
import { getNewMoveIds } from '../model/new-move';

interface MoveGameMovePageProps {
  params: Promise<{ versionGroup: string }>;
}

// 게임 하나의 기술 목록 (/move/game/[versionGroup]). 뼈대는 /move/all과 같고 표에서 설명 열만 뺀다
// md 미만 아래 여백 80: 목록 끝에서 페이지 번호 줄이 맨 위로 버튼(아래 19 + 높이 44)보다 위에 놓이게
export default function MoveGameMovePage({ params }: MoveGameMovePageProps) {
  return (
    <PageLayoutContainer className="pb-20 md:pb-8 lg:pb-12">
      <TypeIconPreload />
      <DamageClassIconPreload />
      <Suspense
        fallback={
          <>
            <SkeletonLine className="h-8 w-48" />
            <PageLayoutSection className="mt-0">
              <MoveListViewSkeleton showDescription={false} />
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

  // '이 게임에서 처음 등장' 토글 (Z기술·다이맥스기술은 뺀다. 없으면 토글이 없다)
  const newMoveIds = getNewMoveIds(moves, debutMoveIds);

  return (
    <>
      <PageLayoutHeaderTitle>{game.nameKo}</PageLayoutHeaderTitle>
      <PageLayoutSection className="mt-0">
        <FilterOptionsProvider
          options={toMoveFilterOptions(types, damageClasses)}
        >
          <Suspense fallback={<MoveListViewSkeleton showDescription={false} />}>
            <MoveListView
              moves={moves}
              showDescription={false}
              newMoveIds={newMoveIds}
            />
          </Suspense>
        </FilterOptionsProvider>
      </PageLayoutSection>
    </>
  );
}
