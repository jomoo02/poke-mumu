import {
  Table,
  TableBody,
  TableEmpty,
  TableHeader,
  TableRows,
} from '@/_shared/ui/data-table';
import type { RefObject } from 'react';

import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  ListResultEmpty,
  ListResultEmptyDescription,
  ListResultEmptyIcon,
  ListResultEmptyReset,
  ListResultEmptyTitle,
} from '@/_shared/ui/list-result-empty';

import { useFilterParam } from '../../model/filter';
import { useNewMoveParam } from '../../model/new-move';
import type { ListMove } from '../../model/move';
import type { MoveSort, SortKey } from '../../model/sort';
import MoveGridList from './move-grid-list';
import { getMoveTableColumns } from './move-table-columns';

interface MoveResultViewProps {
  // 이번 페이지의 기술 (필터·정렬·페이지를 거친 결과)
  moves: readonly ListMove[];
  sortState: MoveSort;
  // 표 머리글을 눌렀을 때 (같은 열이면 방향을 뒤집는다)
  onSort: (sortKey: SortKey) => void;
  // 표의 설명 열 (카드에는 그대로 보인다)
  showDescription: boolean;
  // 빈 결과에서 초기화한 뒤 포커스를 돌려줄 툴바가 든 영역 (목록 section)
  focusRootRef: RefObject<HTMLElement | null>;
}

// 줄 key (모듈 상수: 렌더마다 새 함수를 만들지 않게)
const getMoveKey = (move: ListMove) => move.identifier;

/**
 * 기술 결과 보기. 둘 다 그리고 CSS로 하나만 보인다:
 *   lg 미만: 카드 목록 (정렬은 툴바의 정렬 버튼)
 *   lg 이상: 표 (머리글을 눌러 정렬)
 * 결과가 없으면 카드 목록은 안내로 바꾸고, 표는 머리글을 남긴 채 본문에 안내를 보인다
 */
export default function MoveResultView({
  moves,
  sortState,
  onSort,
  showDescription,
  focusRootRef,
}: MoveResultViewProps) {
  const { clearKeyword } = useKeywordParam();
  const { resetFilters } = useFilterParam();
  const { clearNewMoves } = useNewMoveParam();

  // 초기화는 검색어와 필터(이 게임에서 처음 등장 토글 포함)를 함께 지운다. 같은 틱의 쓰기는 URL 갱신 한 번
  const resetAll = () => {
    clearKeyword();
    resetFilters();
    clearNewMoves();
  };

  // 열 정의는 모듈 상수 (같은 참조여야 줄 memo가 유지된다)
  const columns = getMoveTableColumns(showDescription);

  const empty = (
    <ListResultEmpty>
      <ListResultEmptyIcon />
      <ListResultEmptyTitle>검색 결과가 없어요</ListResultEmptyTitle>
      <ListResultEmptyDescription>
        조건에 맞는 기술을 찾지 못했어요
      </ListResultEmptyDescription>
      <ListResultEmptyReset onReset={resetAll} focusRootRef={focusRootRef} />
    </ListResultEmpty>
  );

  return (
    <>
      <div className="lg:hidden">
        {moves.length === 0 ? empty : <MoveGridList moves={moves} />}
      </div>
      <div className="hidden lg:block">
        <Table columns={columns}>
          <TableHeader
            columns={columns}
            sortState={sortState}
            onSort={onSort}
          />
          <TableBody>
            {moves.length === 0 ? (
              <TableEmpty colSpan={columns.length}>{empty}</TableEmpty>
            ) : (
              <TableRows
                rows={moves}
                columns={columns}
                getRowKey={getMoveKey}
              />
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

export { default as MoveResultViewSkeleton } from './skeleton';
