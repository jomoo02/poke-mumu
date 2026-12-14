import { describe, it, expect } from 'vitest';

import { makeAbility, names } from '../../ability/list-ability.fixture';
import { filterChampionsAbilities } from '../champions';

const ABILITIES = [
  makeAbility({ nameKo: '맹화', gen: 3 }),
  makeAbility({ nameKo: '관통드릴', gen: 9, isChampions: true }),
  makeAbility({ nameKo: '파수견', gen: 9 }),
];

describe('filterChampionsAbilities', () => {
  it('꺼져 있으면 전부 남긴다', () => {
    expect(names(filterChampionsAbilities(ABILITIES, false))).toEqual([
      '맹화',
      '관통드릴',
      '파수견',
    ]);
  });

  it('켜면 챔피언스에서 처음 나온 특성만 남긴다', () => {
    expect(names(filterChampionsAbilities(ABILITIES, true))).toEqual([
      '관통드릴',
    ]);
  });
});
