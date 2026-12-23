// 배틀 밖 효과 (/ability/outside-battle)의 묶음. 나중에 DB로 옮긴다.
// 버전별 차이 같은 자세한 내용은 아직 정하지 않았다 (이 페이지 / 특성 상세 중 어디에 둘지)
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
  // 표에서 반복되는 말. 반복이 없는 묶음은 두지 않는다
  description?: string;
  // 같은 효과끼리 붙여 둔다
  abilities: readonly OutsideBattleAbility[];
}

const OUTSIDE_BATTLE_SECTIONS: readonly OutsideBattleSection[] = [
  {
    id: 'egg',
    title: '알 부화',
    description: '알이 부화할 때까지 필요한 걸음 수가 줄어든다.',
    abilities: [
      { identifier: 'flame-body', name: '불꽃몸', effect: '절반' },
      { identifier: 'magma-armor', name: '마그마의무장', effect: '절반' },
      { identifier: 'steam-engine', name: '증기기관', effect: '절반' },
    ],
  },
  {
    id: 'encounter-rate',
    title: '출현율',
    description: '야생 포켓몬이 나타날 확률이 달라진다.',
    abilities: [
      { identifier: 'illuminate', name: '발광', effect: '2배' },
      { identifier: 'arena-trap', name: '개미지옥', effect: '2배' },
      { identifier: 'no-guard', name: '노가드', effect: '2배' },
      { identifier: 'stench', name: '악취', effect: '절반' },
      { identifier: 'white-smoke', name: '하얀연기', effect: '절반' },
      { identifier: 'quick-feet', name: '속보', effect: '절반' },
      { identifier: 'infiltrator', name: '틈새포착', effect: '절반' },
      {
        identifier: 'sand-veil',
        name: '모래숨기',
        effect: '모래바람에서 절반',
      },
      {
        identifier: 'snow-cloak',
        name: '눈숨기',
        effect: '싸라기눈에서 절반',
      },
      {
        identifier: 'intimidate',
        name: '위협',
        effect: '선두보다 5레벨 이상 낮으면 절반',
      },
      {
        identifier: 'keen-eye',
        name: '날카로운눈',
        effect: '선두보다 5레벨 이상 낮으면 절반',
      },
      { identifier: 'sticky-hold', name: '점착', effect: '낚시할 때 증가' },
      { identifier: 'suction-cups', name: '흡반', effect: '낚시할 때 증가' },
    ],
  },
  {
    id: 'wild-pokemon',
    title: '나오는 포켓몬',
    description: '50% 확률로 다음에 맞는 야생 포켓몬이 나타난다.',
    abilities: [
      { identifier: 'hustle', name: '의욕', effect: '최고 레벨' },
      { identifier: 'vital-spirit', name: '의기양양', effect: '최고 레벨' },
      { identifier: 'pressure', name: '프레셔', effect: '최고 레벨' },
      { identifier: 'magnet-pull', name: '자력', effect: '강철 타입' },
      { identifier: 'static', name: '정전기', effect: '전기 타입' },
      { identifier: 'lightning-rod', name: '피뢰침', effect: '전기 타입' },
      { identifier: 'storm-drain', name: '마중물', effect: '물 타입' },
      { identifier: 'flash-fire', name: '타오르는불꽃', effect: '불꽃 타입' },
      { identifier: 'harvest', name: '수확', effect: '풀 타입' },
      { identifier: 'synchronize', name: '싱크로', effect: '선두와 같은 성격' },
      {
        identifier: 'cute-charm',
        name: '헤롱헤롱바디',
        effect: '선두와 반대 성별 (67%)',
      },
    ],
  },
  {
    id: 'item',
    title: '도구',
    abilities: [
      { identifier: 'pickup', name: '픽업', effect: '배틀 후 여러 도구 획득' },
      {
        identifier: 'honey-gather',
        name: '꿀모으기',
        effect: '배틀 후 달콤한꿀 획득',
      },
      {
        identifier: 'compound-eyes',
        name: '복안',
        effect: '도구를 지닌 야생 포켓몬 출현 증가',
      },
      {
        identifier: 'super-luck',
        name: '대운',
        effect: '도구를 지닌 야생 포켓몬 출현 증가',
      },
    ],
  },
];

export { OUTSIDE_BATTLE_SECTIONS };
export type { OutsideBattleAbility, OutsideBattleSection };
