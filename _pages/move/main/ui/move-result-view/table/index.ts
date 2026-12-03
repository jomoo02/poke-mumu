// 표 틀 (행 데이터·정렬 키를 모른다). 도감과 통합할 때 이 폴더를 _shared/ui/data-table로 옮긴다
export { default as Table } from './table';

export { default as TableSkeleton } from './table-skeleton';

export type {
  ColumnAlign,
  SortOrder,
  SortState,
  TableColumn,
} from './table-column';
