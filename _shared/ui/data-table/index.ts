// 목록 페이지의 표 틀 (행 데이터·정렬 키를 모른다).
// 쓰는 쪽은 열 정의(TableColumn[])를 모듈 상수로 둔다: 행(memo)은 같은 열 참조일 때만 다시 그리지 않는다
export { default as Table } from './table';

export { default as TableSkeleton } from './table-skeleton';

export type {
  ColumnAlign,
  SortOrder,
  SortState,
  TableColumn,
} from './table-column';
