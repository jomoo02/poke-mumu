import type { Move } from './move';

// 기술 수치 (배열 순서 = 화면 순서). 목록(카드 수치 줄 · 표 열 · 정렬 기준)과 상세가 함께 쓴다
const MOVE_STATS = [
  { key: 'power', label: '위력' },
  { key: 'accuracy', label: '명중' },
  { key: 'pp', label: 'PP' },
] as const satisfies readonly { key: keyof Move; label: string }[];

type MoveStatKey = (typeof MOVE_STATS)[number]['key'];

// 키로 이름 찾기 ('power' → '위력')
const MOVE_STAT_LABEL = Object.fromEntries(
  MOVE_STATS.map(({ key, label }) => [key, label]),
) as Record<MoveStatKey, string>;

// 값이 없으면 '-': 변화 기술의 위력, 반드시 맞는 기술의 명중, Z·다이맥스 기술의 PP 등
const formatMoveStat = (value: number | null): string =>
  value === null ? '-' : String(value);

export type { MoveStatKey };

export { MOVE_STATS, MOVE_STAT_LABEL, formatMoveStat };
