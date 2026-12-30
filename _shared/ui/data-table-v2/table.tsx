import type { ComponentProps, CSSProperties } from 'react';

import { cn } from '@/_shared/lib/cn';

// 너비를 적지 않은 열: 남은 폭을 똑같이 나눈다. 최소가 0이라 긴 글자가 열을 밀지 않는다
const DEFAULT_COLUMN_WIDTH = 'minmax(0,1fr)';

interface TableProps extends ComponentProps<'div'> {
  // 열 정의 (너비만 읽는다). 줄마다 이 배열을 map해 칸을 그린다
  columns: readonly { width?: string }[];
}

/**
 * div + role로 만든 표. 모양만 맡고 데이터를 모른다: 줄과 칸은 쓰는 쪽이 조립하고, 다르게 할 부분은 그 부품의 className으로 바꾼다.
 * 열 너비는 여기 한 번만 건다 (--table-cols). 모든 줄이 물려받아 열이 맞는다
 *
 *   <Table columns={columns}>
 *     <TableHeader>
 *       <TableRow>
 *         {columns.map((column) => (
 *           <TableHead key={column.id}>{renderHeader(column)}</TableHead>
 *         ))}
 *       </TableRow>
 *     </TableHeader>
 *     <TableBody>
 *       {rows.map((row) => (
 *         <TableRow key={row.id}>
 *           {columns.map((column) => (
 *             <TableCell key={column.id}>{renderCell(column, row)}</TableCell>
 *           ))}
 *         </TableRow>
 *       ))}
 *     </TableBody>
 *   </Table>
 */
export function Table({ columns, className, style, ...props }: TableProps) {
  return (
    <div
      data-slot="table"
      role="table"
      // Tailwind는 실행 중에 조립한 클래스를 만들지 못하므로 CSS 변수로 넘긴다
      style={
        {
          '--table-cols': columns
            .map(({ width = DEFAULT_COLUMN_WIDTH }) => width)
            .join(' '),
          ...style,
        } as CSSProperties
      }
      className={cn('w-full', className)}
      {...props}
    />
  );
}

// 머리글 묶음. 스크롤해도 사이트 헤더 아래 붙어 있는다 (짧은 표는 className="static")
export function TableHeader({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="table-header"
      role="rowgroup"
      className={cn('sticky top-(--header-height) z-10', className)}
      {...props}
    />
  );
}

// 본문 묶음. isolate: 칸 안의 z-index가 고정된 머리글 위로 올라오지 않는다
export function TableBody({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="table-body"
      role="rowgroup"
      className={cn('isolate', className)}
      {...props}
    />
  );
}

/**
 * 줄 (머리글·본문 공통). 머리글 줄은 높이 42, 본문 줄은 내용에 맞춰 늘어난다.
 * 높이를 고정해야 하는 표만 className으로 정한다 (h-*, 칸의 py-3도 함께 줄인다)
 * relative: 칸 안의 링크(after:absolute after:inset-0)가 줄 전체를 덮는 기준
 */
export function TableRow({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="table-row"
      role="row"
      className={cn(
        'relative grid grid-cols-(--table-cols) items-center border-b bg-background',
        'in-data-[slot=table-header]:h-10.5',
        'in-data-[slot=table-body]:last:border-b-0',
        // 터치 기기에서는 누른 뒤 회색이 남지 않게 hover가 있는 기기에서만
        '[@media(hover:hover)]:in-data-[slot=table-body]:hover:bg-muted/70',
        className,
      )}
      {...props}
    />
  );
}

// 머리글 칸
export function TableHead({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="table-head"
      role="columnheader"
      className={cn(
        'min-w-0 px-4 text-sm font-medium whitespace-nowrap text-foreground',
        className,
      )}
      {...props}
    />
  );
}

// 본문 칸. 줄 높이는 칸의 위아래 여백과 내용이 정한다: 글이 두 줄이 되면 줄도 그만큼 높아진다
export function TableCell({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="table-cell"
      role="cell"
      className={cn('min-w-0 px-4 py-3 text-md', className)}
      {...props}
    />
  );
}
