// 배틀 밖에서 효과가 있는 특성 (/ability/outside-battle)의 묶음. 나중에 DB로 옮긴다.
// 효과는 대략적으로, 그 줄만 읽어도 통하게 적는다. 수치(2배·50% 등)와 게임별 차이는 넣지 않는다
// 근거: docs/research/ability-field-effects.md

interface OutsideBattleAbility {
  // 특성 identifier (/ability/[identifier])
  identifier: string;
  name: string;
  effect: string;
}

interface OutsideBattleSection {
  // 목차 앵커
  id: string;
  title: string;
  // 같은 효과끼리 붙여 둔다
  abilities: readonly OutsideBattleAbility[];
}

const OUTSIDE_BATTLE_SECTIONS: readonly OutsideBattleSection[] = [
  {
    id: 'egg',
    title: '알 부화',
    abilities: [
      {
        identifier: 'flame-body',
        name: '불꽃몸',
        effect: '알의 부화 걸음 수 감소',
      },
      {
        identifier: 'magma-armor',
        name: '마그마의무장',
        effect: '알의 부화 걸음 수 감소',
      },
      {
        identifier: 'steam-engine',
        name: '증기기관',
        effect: '알의 부화 걸음 수 감소',
      },
    ],
  },
  {
    id: 'item',
    title: '도구',
    abilities: [
      {
        identifier: 'pickup',
        name: '픽업',
        effect: '배틀 후 일정 확률로 도구를 주움',
      },
      {
        identifier: 'honey-gather',
        name: '꿀모으기',
        effect: '배틀 후 일정 확률로 달콤한꿀을 주움',
      },
      {
        identifier: 'compound-eyes',
        name: '복안',
        effect: '야생 포켓몬이 도구를 지니고 있을 확률 증가',
      },
      {
        identifier: 'super-luck',
        name: '대운',
        effect: '야생 포켓몬이 도구를 지니고 있을 확률 증가',
      },
    ],
  },
  {
    id: 'fishing',
    title: '낚시',
    abilities: [
      {
        identifier: 'sticky-hold',
        name: '점착',
        effect: '낚시를 했을 때 낚싯대를 무는 확률 증가',
      },
      {
        identifier: 'suction-cups',
        name: '흡반',
        effect: '낚시를 했을 때 낚싯대를 무는 확률 증가',
      },
    ],
  },
  {
    id: 'encounter-rate',
    title: '야생 포켓몬과 만날 확률',
    abilities: [
      {
        identifier: 'illuminate',
        name: '발광',
        effect: '야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'arena-trap',
        name: '개미지옥',
        effect: '야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'no-guard',
        name: '노가드',
        effect: '야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'stench',
        name: '악취',
        effect: '야생 포켓몬과 만날 확률 감소',
      },
      {
        identifier: 'white-smoke',
        name: '하얀연기',
        effect: '야생 포켓몬과 만날 확률 감소',
      },
      {
        identifier: 'quick-feet',
        name: '속보',
        effect: '야생 포켓몬과 만날 확률 감소',
      },
      {
        identifier: 'infiltrator',
        name: '틈새포착',
        effect: '야생 포켓몬과 만날 확률 감소',
      },
      {
        identifier: 'sand-veil',
        name: '모래숨기',
        effect: '모래바람이 불고 있는 장소에서 야생 포켓몬과 만날 확률 감소',
      },
      {
        identifier: 'snow-cloak',
        name: '눈숨기',
        effect: '싸라기눈이 내리고 있는 장소에서 야생 포켓몬과 만날 확률 감소',
      },
    ],
  },
  {
    id: 'wild-pokemon',
    title: '특정 야생 포켓몬과 만날 확률',
    abilities: [
      {
        identifier: 'hustle',
        name: '의욕',
        effect: '레벨이 높은 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'vital-spirit',
        name: '의기양양',
        effect: '레벨이 높은 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'pressure',
        name: '프레셔',
        effect: '레벨이 높은 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'intimidate',
        name: '위협',
        effect: '레벨이 낮은 야생 포켓몬과 만날 확률 감소',
      },
      {
        identifier: 'keen-eye',
        name: '날카로운눈',
        effect: '레벨이 낮은 야생 포켓몬과 만날 확률 감소',
      },
      {
        identifier: 'magnet-pull',
        name: '자력',
        effect: '강철 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'static',
        name: '정전기',
        effect: '전기 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'lightning-rod',
        name: '피뢰침',
        effect: '전기 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'storm-drain',
        name: '마중물',
        effect: '물 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'flash-fire',
        name: '타오르는불꽃',
        effect: '불꽃 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'harvest',
        name: '수확',
        effect: '풀 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'synchronize',
        name: '싱크로',
        effect: '성격이 같은 야생 포켓몬과 만날 확률 증가',
      },
      {
        identifier: 'cute-charm',
        name: '헤롱헤롱바디',
        effect: '성별이 반대인 야생 포켓몬과 만날 확률 증가',
      },
    ],
  },
];

export { OUTSIDE_BATTLE_SECTIONS };
export type { OutsideBattleAbility, OutsideBattleSection };
