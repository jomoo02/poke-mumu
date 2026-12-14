import type { VersionGroup } from '@/_entities/version-group';

interface GameGroup {
  generation: number;
  games: VersionGroup[];
}

// 뺄 계열을 제외한 게임을 세대별로 묶는다. 세대도, 세대 안의 게임도 최신이 먼저
const groupGamesByGeneration = (
  versionGroups: VersionGroup[],
  excludedSeries: readonly string[],
): GameGroup[] => {
  const games = versionGroups
    .filter((vg) => !excludedSeries.includes(vg.series))
    .toSorted((a, b) => b.sortOrder - a.sortOrder);

  const groups = new Map<number, VersionGroup[]>();

  for (const game of games) {
    groups.set(game.generation, [...(groups.get(game.generation) ?? []), game]);
  }

  return [...groups.entries()]
    .toSorted(([a], [b]) => b - a)
    .map(([generation, games]) => ({ generation, games }));
};

const getMoveGameHref = (identifier: string): string =>
  `/move/game/${identifier}`;

export type { GameGroup };

export { groupGamesByGeneration, getMoveGameHref };
