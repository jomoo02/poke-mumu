import { describe, it, expect } from 'vitest';

import type { ListMove } from '@/_entities/move';

import { makeMove, names } from '../move.fixture';
import { filterNewMoves, getNewMoveIds, isZOrMaxMove } from './new-move';

const move = (id: number, moveNumber: number): ListMove => ({
  id,
  moveNumber,
  identifier: String(id),
  nameKo: String(id),
  power: null,
  accuracy: null,
  pp: null,
  description: '',
  type: { id: 0, identifier: 'normal', nameKo: '노말' },
  damageClass: null,
});

describe('isZOrMaxMove', () => {
  it('Z기술·다이맥스기술 번호는 참', () => {
    for (const moveNumber of [
      622, 658, 695, 703, 719, 723, 728, 743, 757, 774,
    ]) {
      expect(isZOrMaxMove(moveNumber)).toBe(true);
    }
  });

  it('그 사이·바로 옆의 일반 기술은 거짓 (다이맥스포 744 포함)', () => {
    for (const moveNumber of [
      621, 659, 694, 704, 718, 720, 722, 729, 742, 744, 756, 775,
    ]) {
      expect(isZOrMaxMove(moveNumber)).toBe(false);
    }
  });
});

describe('getNewMoveIds', () => {
  const moves = [
    move(1, 1),
    move(2, 640),
    move(3, 744),
    move(4, 760),
    move(5, 851),
  ];

  it('첫 등장이 이 게임인 기술 중 Z기술·다이맥스기술을 뺀다', () => {
    expect(getNewMoveIds(moves, [2, 3, 4, 5])).toEqual([3, 5]);
  });

  it('목록에 없는 기술 id는 무시한다', () => {
    expect(getNewMoveIds(moves, [5, 999])).toEqual([5]);
  });

  it('목록 전부가 새 기술이면 토글이 의미 없으므로 빈 배열', () => {
    const firstGameMoves = [move(1, 1), move(2, 2)];

    expect(getNewMoveIds(firstGameMoves, [1, 2])).toEqual([]);
  });

  it('빈 목록은 빈 배열', () => {
    expect(getNewMoveIds([], [1])).toEqual([]);
  });
});

describe('filterNewMoves', () => {
  const MOVES = [
    makeMove({ id: 1, nameKo: '몸통박치기' }),
    makeMove({ id: 2, nameKo: '테라버스트' }),
    makeMove({ id: 3, nameKo: '10만볼트' }),
  ];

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

  it('새 기술이 없는 게임은 켜져 있어도 거르지 않는다', () => {
    expect(filterNewMoves(MOVES, new Set(), true)).toHaveLength(3);
  });
});
