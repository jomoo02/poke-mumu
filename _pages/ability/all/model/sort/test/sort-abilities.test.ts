import { describe, it, expect } from 'vitest';

import { makeAbility, names } from '../../ability/list-ability.fixture';
import { sortAbilitiesByName } from '../sort-abilities';

describe('sortAbilitiesByName', () => {
  it('가나다순', () => {
    const abilities = [
      makeAbility({ nameKo: '맹화' }),
      makeAbility({ nameKo: '가속' }),
      makeAbility({ nameKo: '급류' }),
    ];

    expect(names(sortAbilitiesByName(abilities))).toEqual([
      '가속',
      '급류',
      '맹화',
    ]);
  });

  it('이름이 같으면 특성 번호순', () => {
    const abilities = [
      makeAbility({ nameKo: '같은이름', identifier: 'b', abilityNumber: 20 }),
      makeAbility({ nameKo: '같은이름', identifier: 'a', abilityNumber: 10 }),
    ];

    expect(
      sortAbilitiesByName(abilities).map(({ identifier }) => identifier),
    ).toEqual(['a', 'b']);
  });

  it('원본 배열을 바꾸지 않는다', () => {
    const abilities = [
      makeAbility({ nameKo: '맹화' }),
      makeAbility({ nameKo: '가속' }),
    ];

    sortAbilitiesByName(abilities);

    expect(names(abilities)).toEqual(['맹화', '가속']);
  });
});
