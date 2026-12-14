import { describe, it, expect } from 'vitest';

import { PAGE_SIZE } from '../../../config';
import { DEFAULT_SORT, filterMovesByKeyword } from '@/_entities/move';

import { makeMove, names } from '../../move.fixture';
import { computeMoveResults, type MoveConditions } from '../move-results';

type ResultConditions = Omit<MoveConditions, 'keyword'>;

// 이 게임에서 처음 나온 기술이 없는 경우
const NO_NEW_MOVES: ReadonlySet<number> = new Set();

const conditions = (partial: Partial<ResultConditions>): ResultConditions => ({
  filter: { type: [], damageClass: [] },
  newOnly: false,
  sortState: DEFAULT_SORT,
  page: 1,
  ...partial,
});

const MOVES = [
  makeMove({ nameKo: '화염방사', moveNumber: 53, type: 'fire', power: 90 }),
  makeMove({ nameKo: '막치기', moveNumber: 1, type: 'normal', power: 40 }),
  makeMove({ nameKo: '불꽃세례', moveNumber: 52, type: 'fire', power: 40 }),
  makeMove({ nameKo: '파도타기', moveNumber: 57, type: 'water', power: 90 }),
];

describe('computeMoveResults', () => {
  it('조건이 없으면 전체를 이름순으로', () => {
    const result = computeMoveResults(MOVES, conditions({}), NO_NEW_MOVES);

    expect(names(result.pageMoves)).toEqual([
      '막치기',
      '불꽃세례',
      '파도타기',
      '화염방사',
    ]);
    expect(result.totalCount).toBe(4);
    expect(result.totalPages).toBe(1);
  });

  it('검색한 목록에서 필터 → 정렬', () => {
    const result = computeMoveResults(
      filterMovesByKeyword(MOVES, '불'),
      conditions({
        filter: { type: ['fire'], damageClass: [] },
        sortState: { sort: 'power', order: 'desc' },
      }),
      NO_NEW_MOVES,
    );

    expect(names(result.pageMoves)).toEqual(['불꽃세례']);
    expect(result.totalCount).toBe(1);
  });

  it('결과가 없으면 0개, 1페이지', () => {
    const result = computeMoveResults(
      filterMovesByKeyword(MOVES, '없는기술'),
      conditions({}),
      NO_NEW_MOVES,
    );

    expect(result.pageMoves).toEqual([]);
    expect(result.totalCount).toBe(0);
    expect(result.page).toBe(1);
  });

  it('이 게임에서 처음 등장을 켜면 필터 뒤에 새 기술만 남긴다', () => {
    const moves = [
      makeMove({ id: 1, nameKo: '화염방사', type: 'fire' }),
      makeMove({ id: 2, nameKo: '불꽃세례', type: 'fire' }),
      makeMove({ id: 3, nameKo: '파도타기', type: 'water' }),
    ];

    const result = computeMoveResults(
      moves,
      conditions({
        filter: { type: ['fire'], damageClass: [] },
        newOnly: true,
      }),
      new Set([2, 3]),
    );

    expect(names(result.pageMoves)).toEqual(['불꽃세례']);
  });

  it('PAGE_SIZE로 나누고, 넘치는 페이지는 마지막 페이지로', () => {
    const many = Array.from({ length: PAGE_SIZE + 5 }, (_, index) =>
      makeMove({ nameKo: `기술${index}`, moveNumber: index + 1 }),
    );

    const result = computeMoveResults(
      many,
      conditions({ page: 9 }),
      NO_NEW_MOVES,
    );

    expect(result.totalPages).toBe(2);
    expect(result.page).toBe(2);
    expect(result.pageMoves).toHaveLength(5);
  });
});
