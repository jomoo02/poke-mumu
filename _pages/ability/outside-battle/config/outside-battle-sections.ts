// 배틀 밖에서 효과가 있는 특성 (/ability/outside-battle)의 묶음. 묶음·순서·효과 문구는 이 페이지를 위해 쓴 글이라 코드에 둔다.
// 특성 이름은 DB가 원본이라 적지 않고 identifier로 가져온다 (주석의 이름은 읽기용이라 화면에 나오지 않는다).
// 효과는 대략적으로, 그 줄만 읽어도 통하게 적는다. 수치(2배·50% 등)와 게임별 차이는 넣지 않는다
// 근거: docs/research/ability-field-effects.md

interface OutsideBattleEffect {
  // 특성 identifier (/ability/[identifier]). DB에 없으면 빌드가 실패한다
  identifier: string;
  effect: string;
}

interface OutsideBattleSection {
  // 목차 앵커
  id: string;
  title: string;
  // 같은 효과끼리 붙여 둔다
  abilities: readonly OutsideBattleEffect[];
}

const OUTSIDE_BATTLE_SECTIONS: readonly OutsideBattleSection[] = [
  {
    id: 'egg',
    title: '알 부화',
    abilities: [
      {
        // 불꽃몸
        identifier: 'flame-body',
        effect: '알의 부화 걸음 수 감소',
      },
      {
        // 마그마의무장
        identifier: 'magma-armor',
        effect: '알의 부화 걸음 수 감소',
      },
      {
        // 증기기관
        identifier: 'steam-engine',
        effect: '알의 부화 걸음 수 감소',
      },
    ],
  },
  {
    id: 'item',
    title: '도구',
    abilities: [
      {
        // 픽업
        identifier: 'pickup',
        effect: '배틀 후 일정 확률로 도구를 주움',
      },
      {
        // 꿀모으기
        identifier: 'honey-gather',
        effect: '배틀 후 일정 확률로 달콤한꿀을 주움',
      },
      {
        // 복안
        identifier: 'compound-eyes',
        effect: '야생 포켓몬이 도구를 지니고 있을 확률 증가',
      },
      {
        // 대운
        identifier: 'super-luck',
        effect: '야생 포켓몬이 도구를 지니고 있을 확률 증가',
      },
    ],
  },
  {
    id: 'fishing',
    title: '낚시',
    abilities: [
      {
        // 점착
        identifier: 'sticky-hold',
        effect: '낚시를 했을 때 낚싯대를 무는 확률 증가',
      },
      {
        // 흡반
        identifier: 'suction-cups',
        effect: '낚시를 했을 때 낚싯대를 무는 확률 증가',
      },
    ],
  },
  {
    id: 'encounter-rate',
    title: '야생 포켓몬과 만날 확률',
    abilities: [
      {
        // 발광
        identifier: 'illuminate',
        effect: '야생 포켓몬과 만날 확률 증가',
      },
      {
        // 개미지옥
        identifier: 'arena-trap',
        effect: '야생 포켓몬과 만날 확률 증가',
      },
      {
        // 노가드
        identifier: 'no-guard',
        effect: '야생 포켓몬과 만날 확률 증가',
      },
      {
        // 악취
        identifier: 'stench',
        effect: '야생 포켓몬과 만날 확률 감소',
      },
      {
        // 하얀연기
        identifier: 'white-smoke',
        effect: '야생 포켓몬과 만날 확률 감소',
      },
      {
        // 속보
        identifier: 'quick-feet',
        effect: '야생 포켓몬과 만날 확률 감소',
      },
      {
        // 틈새포착
        identifier: 'infiltrator',
        effect: '야생 포켓몬과 만날 확률 감소',
      },
      {
        // 모래숨기
        identifier: 'sand-veil',
        effect: '모래바람이 불고 있는 장소에서 야생 포켓몬과 만날 확률 감소',
      },
      {
        // 눈숨기
        identifier: 'snow-cloak',
        effect: '눈이 내리고 있는 장소에서 야생 포켓몬과 만날 확률 감소',
      },
    ],
  },
  {
    id: 'wild-pokemon',
    title: '특정 야생 포켓몬과 만날 확률',
    abilities: [
      {
        // 의욕
        identifier: 'hustle',
        effect: '레벨이 높은 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 의기양양
        identifier: 'vital-spirit',
        effect: '레벨이 높은 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 프레셔
        identifier: 'pressure',
        effect: '레벨이 높은 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 위협
        identifier: 'intimidate',
        effect: '레벨이 낮은 야생 포켓몬과 만날 확률 감소',
      },
      {
        // 날카로운눈
        identifier: 'keen-eye',
        effect: '레벨이 낮은 야생 포켓몬과 만날 확률 감소',
      },
      {
        // 자력
        identifier: 'magnet-pull',
        effect: '강철 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 정전기
        identifier: 'static',
        effect: '전기 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 피뢰침
        identifier: 'lightning-rod',
        effect: '전기 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 마중물
        identifier: 'storm-drain',
        effect: '물 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 타오르는불꽃
        identifier: 'flash-fire',
        effect: '불꽃 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 수확
        identifier: 'harvest',
        effect: '풀 타입 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 싱크로
        identifier: 'synchronize',
        effect: '성격이 같은 야생 포켓몬과 만날 확률 증가',
      },
      {
        // 헤롱헤롱바디
        identifier: 'cute-charm',
        effect: '성별이 반대인 야생 포켓몬과 만날 확률 증가',
      },
    ],
  },
];

export { OUTSIDE_BATTLE_SECTIONS };
export type { OutsideBattleEffect, OutsideBattleSection };
