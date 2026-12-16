import { describe, expect, it } from 'vitest';

import { NATURE_STAT_LABELS, NATURES, type NatureStat } from '../nature';

// 능력치 순서 (공격 · 방어 · 특수공격 · 특수방어 · 스피드)
const STATS = Object.keys(NATURE_STAT_LABELS) as NatureStat[];

// 손으로 쓴 데이터라 개수·짝·순서가 맞는지 지킨다
describe('NATURES', () => {
  it('25개이고 identifier가 겹치지 않는다', () => {
    expect(NATURES).toHaveLength(25);
    expect(new Set(NATURES.map((nature) => nature.identifier)).size).toBe(25);
  });

  it('보정 성격 20개는 올리고 내리는 능력치가 서로 다르고, 같은 짝이 두 번 나오지 않는다', () => {
    const pairs = NATURES.flatMap((nature) =>
      nature.up === null ? [] : [`${nature.up}>${nature.down}`],
    );

    expect(pairs).toHaveLength(20);
    expect(new Set(pairs).size).toBe(20);
    NATURES.forEach((nature) => {
      if (nature.up !== null) {
        expect(nature.up).not.toBe(nature.down);
      }
    });
  });

  it('능력치마다 상승 4번 · 하락 4번', () => {
    STATS.forEach((stat) => {
      expect(NATURES.filter((nature) => nature.up === stat)).toHaveLength(4);
      expect(NATURES.filter((nature) => nature.down === stat)).toHaveLength(4);
    });
  });

  it('상승 능력치 순, 같은 상승 안에서는 하락 능력치 순, 무보정 5개는 맨 뒤', () => {
    // 무보정은 순위를 능력치 수(5)로 둬 맨 뒤로 보낸다
    const rank = (stat: NatureStat | null) =>
      stat === null ? STATS.length : STATS.indexOf(stat);
    const keys = NATURES.map((nature) => [rank(nature.up), rank(nature.down)]);
    const sorted = [...keys].sort((a, b) => a[0] - b[0] || a[1] - b[1]);

    expect(keys).toEqual(sorted);
    expect(NATURES.slice(20).every((nature) => nature.up === null)).toBe(true);
  });
});
