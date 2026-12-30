import { cn } from '@/_shared/lib/cn';
import {
  createColumnHelper,
  renderCell,
  renderHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/_shared/ui/data-table-v2';

import { getNatures, type Nature } from '../model/nature';

const columnHelper = createColumnHelper<Nature>();

const columns = columnHelper.columns([
  columnHelper.accessor('nameKo', {
    header: '한글',
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
  }),
  columnHelper.accessor('nameEn', {
    header: '영어',
    cell: ({ getValue }) => getValue(),
  }),
  columnHelper.accessor('nameJa', {
    header: '일본어',
    cell: ({ getValue }) => getValue(),
  }),
]);

// 본문 줄: 배틀 밖 특성 표와 같은 hover. 배경이 둥글어지고 위아래 선이 배경색이 되어 1px 틈으로 보인다.
// 줄을 따라 읽기 위한 것이다 (링크는 없다)
const BODY_ROW_CLASS_NAME = cn(
  '[@media(hover:hover)]:hover:rounded-lg',
  // 아래 선은 자기 선, 위 선은 바로 앞줄의 선이다
  '[@media(hover:hover)]:hover:border-background [@media(hover:hover)]:has-[+:hover]:border-background',
);

export default function NatureNameTable() {
  return (
    <Table columns={columns}>
      <TableHeader className="static">
        {/* 아래 선은 배경색이라 평상시에는 보이지 않고, 첫 줄을 hover하면 머리글과의 틈이 된다 */}
        <TableRow className="rounded-lg border-background bg-muted/70">
          {columns.map((column) => (
            <TableHead key={column.id} className="px-3 text-foreground/70">
              {renderHeader(column)}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {getNatures().map((nature) => (
          <TableRow key={nature.identifier} className={BODY_ROW_CLASS_NAME}>
            {columns.map((column) => (
              <TableCell
                key={column.id}
                className="p-3 leading-snug break-keep"
              >
                {renderCell(column, nature)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
