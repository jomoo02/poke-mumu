import type { ListMove } from '../../../model/move';
import MoveCard from './move-card';
import { MOVE_GRID_LIST_CLASS_NAME } from './move-grid-list-layout';

interface MoveGridListProps {
  moves: readonly ListMove[];
}

// lg 미만: 카드 목록, sm부터 2열 (정렬은 개수 줄의 정렬 버튼)
export default function MoveGridList({ moves }: MoveGridListProps) {
  return (
    <ul className={MOVE_GRID_LIST_CLASS_NAME}>
      {moves.map((move) => (
        <li key={move.identifier}>
          <MoveCard move={move} />
        </li>
      ))}
    </ul>
  );
}

export { default as MoveGridListSkeleton } from './skeleton';
