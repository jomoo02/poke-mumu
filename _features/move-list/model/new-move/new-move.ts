import type { ListMove } from '../move';

/**
 * '이 게임에서 처음 등장' 토글: 켜면 그 게임에서 처음 쓸 수 있게 된 기술(newMoveIds)만 남긴다.
 * 새 기술이 없는 목록(/move/all, 새 기술이 0개인 게임)은 토글이 없으므로 URL에 켜져 있어도 거르지 않는다
 */
const filterNewMoves = (
  moves: readonly ListMove[],
  newMoveIds: ReadonlySet<number>,
  newOnly: boolean,
): readonly ListMove[] =>
  newOnly && newMoveIds.size > 0
    ? moves.filter((move) => newMoveIds.has(move.id))
    : moves;

export { filterNewMoves };
