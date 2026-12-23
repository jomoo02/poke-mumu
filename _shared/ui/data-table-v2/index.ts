// 표 (shadcn Data Table 방식): 모양만 있는 부품 + 열 선언 도우미. 페이지가 열을 선언하고 줄·칸을 직접 조립한다.
// data-table을 대신한다. 표를 모두 옮기면 data-table을 지운다
export {
  createColumnHelper,
  renderCell,
  renderHeader,
  type DataTableColumn,
} from './column-helper';
export {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table';
