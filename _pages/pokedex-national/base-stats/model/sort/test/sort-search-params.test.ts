import { describe, it, expect } from 'vitest';
import { createLoader } from 'nuqs/server';

import { sortSearchParams } from '../sort-search-params';

const load = createLoader(sortSearchParams);

describe('sortSearchParams', () => {
  it('값이 없으면 도감번호, 방향은 없음 (그 기준의 첫 방향으로 해석)', () => {
    expect(load('')).toEqual({ sort: 'dexNumber', order: null });
  });

  it('종족값 기준 정렬', () => {
    expect(load('?sort=specialAttack&order=desc')).toEqual({
      sort: 'specialAttack',
      order: 'desc',
    });
  });

  it('잘못된 정렬은 기본 기준, 잘못된 방향은 없음', () => {
    expect(load('?sort=foo&order=up')).toEqual({
      sort: 'dexNumber',
      order: null,
    });
  });
});
