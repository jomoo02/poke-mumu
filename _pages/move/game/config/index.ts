const PAGE_TITLE = '게임별 기술';

// 게임별 기술에서 빼는 계열. 게임 이름은 DB(version_group)에서 가져오므로 새 게임은 DB에 들어오면 바로 보인다.
// 게임 고르기(/move/game)와 게임 기술 목록(/move/game/[versionGroup])이 같은 규칙을 쓴다 (빠진 게임은 404)
// - 챔피언스: 따로 두는 결정을 보류하는 동안 뺀다
// - 아르세우스(전용 능력치)·Z-A(별도 테이블): 표 모양이 달라, 그 표를 만들 때까지 뺀다
// 결정: docs/decisions/2026-12-10-move-version-list.md
const EXCLUDED_SERIES: readonly string[] = [
  'champions',
  'legends-arceus',
  'legends-za',
];

const isMoveGameSeries = (series: string): boolean =>
  !EXCLUDED_SERIES.includes(series);

export { PAGE_TITLE, EXCLUDED_SERIES, isMoveGameSeries };
