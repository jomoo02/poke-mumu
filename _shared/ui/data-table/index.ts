// 목록 페이지의 표 (컴파운드): 틀 · 머리글 · 본문 · 줄 · 빈 칸을 쓰는 쪽이 조립한다 (행 데이터·정렬 키를 모른다).
// 열 정의(TableColumn[])가 열 너비·머리글·셀·스켈레톤을 함께 정한다. 열은 defineTable에 한 번만 넘기고,
// 돌려받은 부품(표·머리글·줄·빈 칸·스켈레톤)으로 조립한다: 표와 스켈레톤의 열이 어긋나지 않고, 줄(memo)은 같은 열 참조를 쓴다
export { defineTable } from './define-table';
export { TableBody } from './table';

export type {
  ColumnAlign,
  SortOrder,
  SortState,
  TableColumn,
} from './table-column';
