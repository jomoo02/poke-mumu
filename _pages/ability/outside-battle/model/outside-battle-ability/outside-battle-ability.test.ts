import { describe, expect, it } from 'vitest';

import { addAbilityNames } from './outside-battle-ability';

const EFFECTS = [
  { identifier: 'flame-body', effect: '알의 부화 걸음 수 감소' },
  { identifier: 'pickup', effect: '배틀 후 일정 확률로 도구를 주움' },
];

describe('addAbilityNames', () => {
  it('identifier가 같은 특성 이름을 붙이고, 효과의 순서를 지킨다', () => {
    const names = [
      { identifier: 'pickup', nameKo: '픽업' },
      { identifier: 'flame-body', nameKo: '불꽃몸' },
    ];

    expect(addAbilityNames(EFFECTS, names)).toEqual([
      { ...EFFECTS[0], name: '불꽃몸' },
      { ...EFFECTS[1], name: '픽업' },
    ]);
  });

  it('DB에 없는 identifier면 어떤 값인지 알려 주는 에러를 낸다', () => {
    const names = [{ identifier: 'flame-body', nameKo: '불꽃몸' }];

    expect(() => addAbilityNames(EFFECTS, names)).toThrow('pickup');
  });
});
