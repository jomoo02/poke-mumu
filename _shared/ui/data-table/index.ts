// 목록 페이지의 표 (컴파운드): 틀 · 머리글 · 본문 · 줄 · 빈 칸을 쓰는 쪽이 조립한다 (행 데이터·정렬 키를 모른다).
// 열 정의(TableColumn[])가 열 너비·머리글·셀·스켈레톤을 함께 정한다. 쓰는 쪽은 모듈 상수 하나를 모든 부품에 넘긴다:
// 줄(memo)은 같은 열 참조일 때만 다시 그리지 않고, 표와 스켈레톤의 열이 어긋나지 않는다
export { Table, TableBody, TableEmpty } from './table';
export { TableHeader } from './table-header';
export { TableRows } from './table-row';
export {
  TableHeaderSkeleton,
  TableRowsSkeleton,
  TableSkeleton,
} from './table-skeleton';

export type {
  ColumnAlign,
  SortOrder,
  SortState,
  TableColumn,
} from './table-column';
