import type { OutsideBattleEffect } from '../../config/outside-battle-sections';

interface AbilityName {
  identifier: string;
  nameKo: string;
}

// 표의 한 줄: 코드의 효과 문구 + DB의 특성 이름
interface OutsideBattleAbility extends OutsideBattleEffect {
  name: string;
}

// 순서는 effects를 따른다. 이름이 없으면 identifier가 틀린 것이므로 에러를 낸다 (깨진 링크가 배포되지 않게)
const addAbilityNames = (
  effects: readonly OutsideBattleEffect[],
  abilityNames: readonly AbilityName[],
): OutsideBattleAbility[] => {
  const nameByIdentifier = new Map(
    abilityNames.map(({ identifier, nameKo }) => [identifier, nameKo]),
  );

  return effects.map((effect) => {
    const name = nameByIdentifier.get(effect.identifier);

    if (name === undefined) {
      throw new Error(`Unknown ability identifier: "${effect.identifier}"`);
    }

    return { ...effect, name };
  });
};

export { addAbilityNames };
export type { AbilityName, OutsideBattleAbility };
