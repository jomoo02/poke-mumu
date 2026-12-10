import { describe, it, expect } from 'vitest';

import type { VersionGroup } from '@/_entities/version-group';

import { groupGamesByGeneration } from './game-group';

const vg = (
  identifier: string,
  generation: number,
  sortOrder: number,
  series = 'mainline',
): VersionGroup => ({
  id: sortOrder,
  identifier,
  nameKo: identifier,
  nameEn: identifier,
  generation,
  sortOrder,
  series,
});

describe('groupGamesByGeneration', () => {
  it('세대와 세대 안의 게임을 최신 순서로 묶는다', () => {
    const groups = groupGamesByGeneration(
      [
        vg('red-blue', 1, 1),
        vg('emerald', 3, 7),
        vg('firered-leafgreen', 3, 6),
        vg('ruby-sapphire', 3, 5),
      ],
      [],
    );

    expect(groups.map((g) => g.generation)).toEqual([3, 1]);
    expect(groups[0].games.map((g) => g.identifier)).toEqual([
      'emerald',
      'firered-leafgreen',
      'ruby-sapphire',
    ]);
  });

  it('뺄 계열은 제외하고, 게임이 모두 빠진 세대는 남기지 않는다', () => {
    const groups = groupGamesByGeneration(
      [
        vg('champions', 10, 24, 'champions'),
        vg('scarlet-violet', 9, 21),
        vg('legends-z-a', 9, 22, 'legends-za'),
      ],
      ['champions'],
    );

    expect(groups).toEqual([
      {
        generation: 9,
        games: [
          vg('legends-z-a', 9, 22, 'legends-za'),
          vg('scarlet-violet', 9, 21),
        ],
      },
    ]);
  });
});
