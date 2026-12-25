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
    cell: ({ getValue }) => getValue(),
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

export default function NatureNameTable() {
  return (
    <Table columns={columns}>
      <TableHeader className="static">
        <TableRow className="in-data-[slot=table-header]:h-9">
          {columns.map((column) => (
            <TableHead
              key={column.id}
              className="px-2.5 first:pl-0 text-foreground/70"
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
            className="[@media(hover:hover)]:in-data-[slot=table-body]:hover:bg-background"
          >
            {columns.map((column) => (
              <TableCell key={column.id} className="p-2.5 first:pl-0">
                {renderCell(column, nature)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
