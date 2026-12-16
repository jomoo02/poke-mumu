// 성격이 올리고 내리는 능력치 (HP는 성격의 영향을 받지 않는다). 키는 종족값 표와 같은 이름을 쓴다
export type NatureStat =
  'attack' | 'defense' | 'specialAttack' | 'specialDefense' | 'speed';

// 능력치 화면 이름
export const NATURE_STAT_LABELS: Record<NatureStat, string> = {
  attack: '공격',
  defense: '방어',
  specialAttack: '특수공격',
  specialDefense: '특수방어',
  speed: '스피드',
};

interface NatureNames {
  identifier: string;
  ko: string;
  en: string;
  ja: string;
}

// 보정 성격은 한 능력치를 1.1배, 다른 능력치를 0.9배로 바꾼다. 무보정 성격은 둘 다 null
export type Nature = NatureNames &
  ({ up: NatureStat; down: NatureStat } | { up: null; down: null });

/**
 * 성격 25개. 순서 = 화면 순서:
 * 올리는 능력치(공격 · 방어 · 특수공격 · 특수방어 · 스피드) 순, 같은 능력치 안에서는 내리는 능력치 순, 무보정 5개는 맨 뒤
 */
export const NATURES: readonly Nature[] = [
  {
    identifier: 'lonely',
    ko: '외로움',
    en: 'Lonely',
    ja: 'さみしがり',
    up: 'attack',
    down: 'defense',
  },
  {
    identifier: 'adamant',
    ko: '고집',
    en: 'Adamant',
    ja: 'いじっぱり',
    up: 'attack',
    down: 'specialAttack',
  },
  {
    identifier: 'naughty',
    ko: '개구쟁이',
    en: 'Naughty',
    ja: 'やんちゃ',
    up: 'attack',
    down: 'specialDefense',
  },
  {
    identifier: 'brave',
    ko: '용감',
    en: 'Brave',
    ja: 'ゆうかん',
    up: 'attack',
    down: 'speed',
  },
  {
    identifier: 'bold',
    ko: '대담',
    en: 'Bold',
    ja: 'ずぶとい',
    up: 'defense',
    down: 'attack',
  },
  {
    identifier: 'impish',
    ko: '장난꾸러기',
    en: 'Impish',
    ja: 'わんぱく',
    up: 'defense',
    down: 'specialAttack',
  },
  {
    identifier: 'lax',
    ko: '촐랑',
    en: 'Lax',
    ja: 'のうてんき',
    up: 'defense',
    down: 'specialDefense',
  },
  {
    identifier: 'relaxed',
    ko: '무사태평',
    en: 'Relaxed',
    ja: 'のんき',
    up: 'defense',
    down: 'speed',
  },
  {
    identifier: 'modest',
    ko: '조심',
    en: 'Modest',
    ja: 'ひかえめ',
    up: 'specialAttack',
    down: 'attack',
  },
  {
    identifier: 'mild',
    ko: '의젓',
    en: 'Mild',
    ja: 'おっとり',
    up: 'specialAttack',
    down: 'defense',
  },
  {
    identifier: 'rash',
    ko: '덜렁',
    en: 'Rash',
    ja: 'うっかりや',
    up: 'specialAttack',
    down: 'specialDefense',
  },
  {
    identifier: 'quiet',
    ko: '냉정',
    en: 'Quiet',
    ja: 'れいせい',
    up: 'specialAttack',
    down: 'speed',
  },
  {
    identifier: 'calm',
    ko: '차분',
    en: 'Calm',
    ja: 'おだやか',
    up: 'specialDefense',
    down: 'attack',
  },
  {
    identifier: 'gentle',
    ko: '얌전',
    en: 'Gentle',
    ja: 'おとなしい',
    up: 'specialDefense',
    down: 'defense',
  },
  {
    identifier: 'careful',
    ko: '신중',
    en: 'Careful',
    ja: 'しんちょう',
    up: 'specialDefense',
    down: 'specialAttack',
  },
  {
    identifier: 'sassy',
    ko: '건방',
    en: 'Sassy',
    ja: 'なまいき',
    up: 'specialDefense',
    down: 'speed',
  },
  {
    identifier: 'timid',
    ko: '겁쟁이',
    en: 'Timid',
    ja: 'おくびょう',
    up: 'speed',
    down: 'attack',
  },
  {
    identifier: 'hasty',
    ko: '성급',
    en: 'Hasty',
    ja: 'せっかち',
    up: 'speed',
    down: 'defense',
  },
  {
    identifier: 'jolly',
    ko: '명랑',
    en: 'Jolly',
    ja: 'ようき',
    up: 'speed',
    down: 'specialAttack',
  },
  {
    identifier: 'naive',
    ko: '천진난만',
    en: 'Naive',
    ja: 'むじゃき',
    up: 'speed',
    down: 'specialDefense',
  },
  {
    identifier: 'hardy',
    ko: '노력',
    en: 'Hardy',
    ja: 'がんばりや',
    up: null,
    down: null,
  },
  {
    identifier: 'docile',
    ko: '온순',
    en: 'Docile',
    ja: 'すなお',
    up: null,
    down: null,
  },
  {
    identifier: 'serious',
    ko: '성실',
    en: 'Serious',
    ja: 'まじめ',
    up: null,
    down: null,
  },
  {
    identifier: 'bashful',
    ko: '수줍음',
    en: 'Bashful',
    ja: 'てれや',
    up: null,
    down: null,
  },
  {
    identifier: 'quirky',
    ko: '변덕',
    en: 'Quirky',
    ja: 'きまぐれ',
    up: null,
    down: null,
  },
];
