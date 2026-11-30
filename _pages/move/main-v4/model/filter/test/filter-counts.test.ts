import { describe, it, expect } from 'vitest';

import { makeMove } from '../../move/list-move.fixture';
import { countFilterOptions } from '../filter-counts';

const MOVES = [
  makeMove({ nameKo: '화염방사', type: 'fire', damageClass: 'special' }),
  makeMove({ nameKo: '불꽃펀치', type: 'fire', damageClass: 'physical' }),
  makeMove({ nameKo: '파도타기', type: 'water', damageClass: 'special' }),
  makeMove({ nameKo: '아쿠아테일', type: 'water', damageClass: 'physical' }),
  makeMove({ nameKo: '물대포', type: 'water', damageClass: 'special' }),
];

describe('countFilterOptions', () => {
  it('조건이 없으면 값별 전체 수', () => {
    const counts = countFilterOptions(MOVES, { type: [], damageClass: [] });

    expect(counts.type).toEqual({ fire: 2, water: 3 });
    expect(counts.damageClass).toEqual({ special: 3, physical: 2 });
  });

  it('자기 그룹의 필터는 빼고, 다른 그룹의 필터는 건다', () => {
    const counts = countFilterOptions(MOVES, {
      type: ['fire'],
      damageClass: ['physical'],
    });

    // 타입 숫자: 물리만 걸고 센다 (불꽃을 골랐어도 물은 0이 아니다)
    expect(counts.type).toEqual({ fire: 1, water: 1 });
    // 분류 숫자: 불꽃만 걸고 센다
    expect(counts.damageClass).toEqual({ special: 1, physical: 1 });
  });

  it('받은 목록만 센다 (검색한 목록을 넘기면 검색어가 반영된다)', () => {
    const counts = countFilterOptions(MOVES.slice(0, 2), {
      type: [],
      damageClass: [],
    });

    expect(counts.type).toEqual({ fire: 2 });
  });
});
