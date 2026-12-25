import { describe, expect, it } from 'vitest';

import {
  getNatures,
  getNaturesByIncrease,
  getNatureStats,
  isNeutralNature,
} from '../nature';

describe('isNeutralNature', () => {
  it('무보정 성격 5개만 고른다', () => {
    expect(
      getNatures()
        .filter(isNeutralNature)
        .map(({ nameKo }) => nameKo),
    ).toEqual(['노력', '온순', '수줍음', '변덕', '성실']);
  });
});

describe('getNaturesByIncrease', () => {
  it('무보정도 제자리에 넣어 하락 능력치 순으로 돌려준다', () => {
    expect(getNaturesByIncrease('attack').map(({ nameKo }) => nameKo)).toEqual([
      '노력',
      '외로움',
      '고집',
      '개구쟁이',
      '용감',
    ]);
    expect(getNaturesByIncrease('speed').map(({ nameKo }) => nameKo)).toEqual([
      '겁쟁이',
      '성급',
      '명랑',
      '천진난만',
      '성실',
    ]);
  });

  it('어느 능력치든 하락 열이 빠짐없이 한 번씩 나온다', () => {
    const stats = getNatureStats();

    stats.forEach((increase) => {
      expect(
        getNaturesByIncrease(increase).map(({ decrease }) => decrease),
      ).toEqual(stats);
    });
  });
});
