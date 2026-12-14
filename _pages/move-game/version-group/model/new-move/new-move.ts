import type { ListMove } from '@/_entities/move';

/**
 * Z기술·다이맥스기술의 기술 번호 (Bulbapedia #). 둘 다 닫힌 묶음이라 번호로 가린다.
 * - Z기술: 622–658 (일반 Z기술 18 · 필살피카슛), 695–703, 719, 723–728 (전용 Z기술)
 * - 다이맥스기술: 743 (다이월), 757–774
 * 다이맥스포(744)는 무한다이노의 일반 기술이라 넣지 않는다
 */
const Z_AND_MAX_MOVE_NUMBER_RANGES: readonly (readonly [number, number])[] = [
  [622, 658],
  [695, 703],
  [719, 719],
  [723, 728],
  [743, 743],
  [757, 774],
];

const isZOrMaxMove = (moveNumber: number) =>
  Z_AND_MAX_MOVE_NUMBER_RANGES.some(
    ([from, to]) => moveNumber >= from && moveNumber <= to,
  );

/**
 * 이 게임에서 처음 쓸 수 있게 된 기술 id ('이 게임에서 처음 등장' 토글).
 * debutMoveIds는 첫 등장 게임이 이 게임인 기술 (DB 뷰 move_debut). 목록에 있는 기술만 남기고 Z기술·다이맥스기술은 뺀다.
 * 목록 전부가 새 기술이면(레드·블루) 토글을 켜도 목록이 같으므로 []를 돌려준다 (빈 배열이면 토글이 없다)
 */
const getNewMoveIds = (
  moves: readonly ListMove[],
  debutMoveIds: readonly number[],
): number[] => {
  const debut = new Set(debutMoveIds);

  const newMoveIds = moves
    .filter((move) => debut.has(move.id) && !isZOrMaxMove(move.moveNumber))
    .map((move) => move.id);

  return newMoveIds.length === moves.length ? [] : newMoveIds;
};

/**
 * '이 게임에서 처음 등장' 토글: 켜면 이 게임에서 처음 쓸 수 있게 된 기술(newMoveIds)만 남긴다.
 * 새 기술이 0개인 게임은 토글이 없으므로 URL에 켜져 있어도 거르지 않는다
 */
const filterNewMoves = (
  moves: readonly ListMove[],
  newMoveIds: ReadonlySet<number>,
  newOnly: boolean,
): readonly ListMove[] =>
  newOnly && newMoveIds.size > 0
    ? moves.filter((move) => newMoveIds.has(move.id))
    : moves;

export { getNewMoveIds, isZOrMaxMove, filterNewMoves };
