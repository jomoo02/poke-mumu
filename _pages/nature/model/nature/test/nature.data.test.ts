import { describe, expect, it } from 'vitest';

import { getNatureStats } from '../nature';
import { NATURE_DATA } from '../nature.data';

// 손으로 쓴 데이터라 개수·짝·순서가 맞는지 지킨다
describe('NATURE_DATA', () => {
  it('25개이고 identifier가 겹치지 않는다', () => {
    expect(NATURE_DATA).toHaveLength(25);
    expect(new Set(NATURE_DATA.map((nature) => nature.identifier)).size).toBe(
      25,
    );
  });

  it('상승 능력치 순, 같은 상승 안에서는 하락 능력치 순으로 모든 짝이 한 번씩 나온다', () => {
    const pairs = NATURE_DATA.slice(0, 20).map(
      ({ increase, decrease }) => `${increase}>${decrease}`,
    );
    const stats = getNatureStats();
    const expected = stats.flatMap((increase) =>
      stats
        .filter((decrease) => decrease !== increase)
        .map((decrease) => `${increase}>${decrease}`),
    );

    expect(pairs).toEqual(expected);
  });

  it('무보정 5개는 맨 뒤에 능력치 순으로 나온다', () => {
    const neutrals = NATURE_DATA.slice(20);

    expect(
      neutrals.map(({ nameKo, increase, decrease }) => [
        nameKo,
        increase,
        decrease,
      ]),
    ).toEqual([
      ['노력', 'attack', 'attack'],
      ['온순', 'defense', 'defense'],
      ['수줍음', 'specialAttack', 'specialAttack'],
      ['변덕', 'specialDefense', 'specialDefense'],
      ['성실', 'speed', 'speed'],
    ]);
  });
});
