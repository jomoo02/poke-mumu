import { describe, expect, it } from 'vitest';

import { NATURES } from '../../../config/nature';
import { filterNaturesByKeyword } from '../search-natures';

const names = (keyword: string) =>
  filterNaturesByKeyword(NATURES, keyword).map((nature) => nature.ko);

describe('filterNaturesByKeyword', () => {
  it('검색어가 비면 전부 남긴다', () => {
    expect(names('')).toHaveLength(25);
    expect(names('   ')).toHaveLength(25);
  });

  it('한글 이름 부분 일치', () => {
    expect(names('명랑')).toEqual(['명랑']);
    expect(names('천진')).toEqual(['천진난만']);
  });

  it('영문 이름은 대소문자를 무시한다', () => {
    expect(names('jolly')).toEqual(['명랑']);
    expect(names('ADAMANT')).toEqual(['고집']);
  });

  it('일본어 이름 부분 일치', () => {
    expect(names('ようき')).toEqual(['명랑']);
    expect(names('いじっぱり')).toEqual(['고집']);
  });

  it('가타카나로 쳐도 히라가나 이름을 찾는다', () => {
    expect(names('ヨウキ')).toEqual(['명랑']);
    expect(names('イジッパリ')).toEqual(['고집']);
    expect(names('おクビョう')).toEqual(['겁쟁이']);
  });

  it('자모 분리형(NFD) 검색어도 찾는다', () => {
    expect(names('겁쟁이'.normalize('NFD'))).toEqual(['겁쟁이']);
  });

  it('능력치 이름으로는 찾지 않는다', () => {
    expect(names('스피드')).toEqual([]);
  });
});
