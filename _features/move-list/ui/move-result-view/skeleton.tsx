import { MoveGridListSkeleton } from './move-grid-list';
import { getMoveTableColumns } from './move-table-columns';
import {
  TableHeaderSkeleton,
  TableRowsSkeleton,
  TableSkeleton,
} from '@/_shared/ui/data-table';

// 화면을 채울 만큼만 그린다 (실제 한 페이지는 PAGE_SIZE개)

interface MoveResultViewSkeletonProps {
  showDescription: boolean;
}
const CARD_COUNT = 6;
const TABLE_ROW_COUNT = 10;

/**
 * MoveResultView와 같은 분기로 자리를 잡는다: lg 미만 카드 / lg 이상 표.
 * 카드는 MoveCard와 같은 틀·간격, 표는 같은 열 설정(getMoveTableColumns)으로 그려 로딩 전후로 움직이지 않는다
 */
export default function MoveResultViewSkeleton({
  showDescription,
}: MoveResultViewSkeletonProps) {
  const columns = getMoveTableColumns(showDescription);

  return (
    <>
      <div className="lg:hidden">
        <MoveGridListSkeleton count={CARD_COUNT} />
      </div>
      <div className="hidden lg:block">
        <TableSkeleton columns={columns}>
          <TableHeaderSkeleton columns={columns} />
          <TableRowsSkeleton columns={columns} rowCount={TABLE_ROW_COUNT} />
        </TableSkeleton>
      </div>
    </>
  );
}
