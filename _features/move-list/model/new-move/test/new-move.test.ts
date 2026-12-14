import { describe, it, expect } from 'vitest';

import { makeMove, names } from '../../move/list-move.fixture';
import { filterNewMoves } from '../new-move';

const MOVES = [
  makeMove({ id: 1, nameKo: '몸통박치기' }),
  makeMove({ id: 2, nameKo: '테라버스트' }),
  makeMove({ id: 3, nameKo: '10만볼트' }),
];

describe('filterNewMoves', () => {
  it('꺼져 있으면 전부 남긴다', () => {
    expect(names(filterNewMoves(MOVES, new Set([2]), false))).toEqual([
      '몸통박치기',
      '테라버스트',
      '10만볼트',
    ]);
  });

  it('켜면 새 기술만 남긴다', () => {
    expect(names(filterNewMoves(MOVES, new Set([2]), true))).toEqual([
      '테라버스트',
    ]);
  });

  it('새 기술이 없는 목록은 켜져 있어도 거르지 않는다', () => {
    expect(filterNewMoves(MOVES, new Set(), true)).toHaveLength(3);
  });
});
