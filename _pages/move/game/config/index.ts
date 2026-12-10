const PAGE_TITLE = '게임별 기술';

// 게임 목록에서 빼는 계열. 게임 이름은 DB(version_group)에서 가져오므로 새 게임은 DB에 들어오면 바로 보인다.
// 챔피언스: 따로 두는 결정을 보류하는 동안 게임별 기술 목록에서 뺀다
// 결정: docs/decisions/2026-12-10-move-version-list.md
const EXCLUDED_SERIES: readonly string[] = ['champions'];

export { PAGE_TITLE, EXCLUDED_SERIES };
