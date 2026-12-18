import { describe, it, expect } from 'vitest';
import { createLoader } from 'nuqs/server';

import { sortSearchParams } from '../sort-search-params';

const load = createLoader(sortSearchParams);

describe('sortSearchParams', () => {
  it('값이 없으면 이름, 방향은 없음 (그 기준의 첫 방향으로 해석)', () => {
    expect(load('')).toEqual({ sort: 'name', order: null });
  });

  it('위력 높은 순', () => {
    expect(load('?sort=power&order=desc')).toEqual({
      sort: 'power',
      order: 'desc',
    });
  });

  it('잘못된 정렬·방향과 없어진 번호 정렬은 기본값', () => {
    expect(load('?sort=foo&order=up')).toEqual({ sort: 'name', order: null });
    expect(load('?sort=moveNumber').sort).toBe('name');
  });
});
