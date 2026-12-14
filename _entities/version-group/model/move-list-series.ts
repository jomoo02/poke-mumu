/**
 * 게임별 기술(/move/game, /move/game/[versionGroup])이 아직 다루지 않는 계열 (version_group.series).
 * 게임의 성질이 아니라 그 기능의 임시 정책이다. 게임 고르기와 게임 기술 목록 두 페이지가
 * 같은 규칙을 써야 해서(목록에서 빼면 주소로 들어와도 404) 여기 둔다.
 * 새 게임은 DB에 들어오면 바로 보인다 (빼는 계열만 적는다).
 * - champions: 따로 두는 결정을 보류하는 동안 뺀다
 * - legends-arceus(전용 능력치)·legends-za(별도 테이블): 표 모양이 달라, 그 표를 만들 때까지 뺀다
 * 결정: docs/decisions/2026-12-10-move-version-list.md
 */
const MOVE_LIST_EXCLUDED_SERIES: readonly string[] = [
  'champions',
  'legends-arceus',
  'legends-za',
];

const isMoveListSeries = (series: string): boolean =>
  !MOVE_LIST_EXCLUDED_SERIES.includes(series);

export { MOVE_LIST_EXCLUDED_SERIES, isMoveListSeries };
