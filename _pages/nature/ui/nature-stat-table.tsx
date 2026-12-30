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

import { getNatures, isNeutralNature, type Nature } from '../model/nature';
import NatureStatDirection from './nature-stat-direction';

const columnHelper = createColumnHelper<Nature>();

const columns = columnHelper.columns([
  columnHelper.accessor('nameKo', {
    header: '성격',
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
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

// 본문 줄: 배틀 밖 특성 표와 같은 hover. 배경이 둥글어지고 위아래 선이 배경색이 되어 1px 틈으로 보인다.
// 줄을 따라 읽기 위한 것이다 (링크는 없다)
const BODY_ROW_CLASS_NAME = cn(
  '[@media(hover:hover)]:hover:rounded-lg',
  // 아래 선은 자기 선, 위 선은 바로 앞줄의 선이다
  '[@media(hover:hover)]:hover:border-background [@media(hover:hover)]:has-[+:hover]:border-background',
);

// 능력치 보정 표 (md 미만): 성격 · 상승 · 하락을 한 줄씩. 무보정은 상승·하락 칸을 합쳐 '무보정' 하나로 적는다
export default function NatureStatTable() {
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
            {isNeutralNature(nature) ? (
              <>
                <TableCell className="p-3 leading-snug font-medium break-keep">
                  {nature.nameKo}
                </TableCell>
                <TableCell
                  aria-colspan={2}
                  className="col-span-2 p-3 leading-snug"
                >
                  무보정
                </TableCell>
              </>
            ) : (
              columns.map((column) => (
                // 오른쪽 여백을 두지 않아 좁은 화면에서도 '특수공격 ⇈'이 한 줄에 들어간다
                <TableCell
                  key={column.id}
                  className="py-3 pr-0 pl-3 leading-snug break-keep"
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
