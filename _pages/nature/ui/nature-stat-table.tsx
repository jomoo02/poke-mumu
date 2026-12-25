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

import { getNatures, isNeutralNature, type Nature } from '../model/nature';
import NatureStatDirection from './nature-stat-direction';

const columnHelper = createColumnHelper<Nature>();

const columns = columnHelper.columns([
  columnHelper.accessor('nameKo', {
    header: '성격',
    cell: ({ getValue }) => getValue(),
  }),
  columnHelper.accessor('increase', {
    header: '상승',
    cell: ({ getValue }) => (
      <NatureStatDirection stat={getValue()} direction="up" />
    ),
  }),
  columnHelper.accessor('decrease', {
    header: '하락',
    cell: ({ getValue }) => (
      <NatureStatDirection stat={getValue()} direction="down" />
    ),
  }),
]);

// 능력치 보정 표 (md 미만): 성격 · 상승 · 하락을 한 줄씩. 무보정은 상승·하락 칸을 합쳐 '무보정' 하나로 적는다
export default function NatureStatTable() {
  return (
    <Table columns={columns}>
      <TableHeader className="static">
        <TableRow className="in-data-[slot=table-header]:h-9">
          {columns.map((column) => (
            <TableHead
              key={column.id}
              className="px-2.5 text-foreground/70 first:pl-0"
            >
              {renderHeader(column)}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {getNatures().map((nature) => (
          <TableRow
            key={nature.identifier}
            // 줄에 링크가 없으므로 누를 수 있어 보이는 hover 배경을 뺀다
            className="[@media(hover:hover)]:in-data-[slot=table-body]:hover:bg-background"
          >
            {isNeutralNature(nature) ? (
              <>
                <TableCell className="px-2.5 py-2.5 first:pl-0">
                  {nature.nameKo}
                </TableCell>
                <TableCell
                  aria-colspan={2}
                  className="col-span-2 px-2.5 py-2.5 text-foreground/70"
                >
                  무보정
                </TableCell>
              </>
            ) : (
              columns.map((column) => (
                // 오른쪽 여백을 두지 않아 좁은 화면에서도 '특수공격 ⇈'이 한 줄에 들어간다
                <TableCell
                  key={column.id}
                  className="py-2.5 pr-0 pl-2.5 first:pl-0"
                >
                  {renderCell(column, nature)}
                </TableCell>
              ))
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
