interface Ability {
  id: number;
  identifier: string;
  nameKo: string;
  flavorText: string;
}

interface AbilityDetail extends Ability {
  // 게임 공식 특성 번호 (Bulbapedia #). 빈 번호가 있다
  abilityNumber: number;
  nameEn: string;
  nameJa: string;
  gen: number;
  isChampions: boolean;
}

const getAbilityHref = (ability: Ability) => {
  return `/ability/${ability.identifier}`;
};

// 등장 세대 ('9세대'). 챔피언스에서 나온 특성도 세대로 적는다 (챔피언스인지는 목록의 '챔피언스에서 처음 등장' 토글이 보여 준다)
const getAbilityAppeared = (ability: Pick<AbilityDetail, 'gen'>) => {
  return `${ability.gen}세대`;
};

const getAbilitySubName = (ability: AbilityDetail) => {
  return `${ability.nameEn} / ${ability.nameJa}`;
};

export type { Ability, AbilityDetail };

export { getAbilityHref, getAbilityAppeared, getAbilitySubName };
