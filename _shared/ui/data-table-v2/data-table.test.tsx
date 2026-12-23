import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';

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
} from './index';

interface Move {
  id: string;
  name: string;
  power: number;
}

const columnHelper = createColumnHelper<Move>();

const columns = columnHelper.columns([
  columnHelper.accessor('name', {
    header: '이름',
    cell: ({ row, getValue }) => `${row.original.id}:${getValue()}`,
  }),
  columnHelper.accessor('power', {
    header: () => <b>위력</b>,
    width: '4rem',
    // getValue()는 number로 추론된다
    cell: ({ getValue }) => getValue().toFixed(1),
  }),
]);

const MOVES: readonly Move[] = [
  { id: 'a', name: '몸통박치기', power: 40 },
  { id: 'b', name: '화염방사', power: 90 },
];

const renderTable = () =>
  render(
    <Table columns={columns}>
      <TableHeader className="static">
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column.id}>{renderHeader(column)}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {MOVES.map((move) => (
          <TableRow key={move.id}>
            {columns.map((column) => (
              <TableCell key={column.id} className="px-3">
                {renderCell(column, move)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>,
  );

afterEach(cleanup);

describe('data-table-v2', () => {
  it('열 id는 필드 이름이고, 따로 적으면 그 값을 쓴다', () => {
    const custom = columnHelper.accessor('name', {
      id: 'label',
      header: '이름',
      cell: ({ getValue }) => getValue(),
    });

    expect(columns.map(({ id }) => id)).toEqual(['name', 'power']);
    expect(custom.id).toBe('label');
  });

  it('머리글은 글자와 함수를 모두 그린다', () => {
    renderTable();

    expect(
      screen.getAllByRole('columnheader').map((head) => head.textContent),
    ).toEqual(['이름', '위력']);
  });

  it('칸은 row.original과 getValue()로 그린다', () => {
    renderTable();

    expect(screen.getAllByRole('cell').map((cell) => cell.textContent)).toEqual(
      ['a:몸통박치기', '40.0', 'b:화염방사', '90.0'],
    );
  });

  it('너비를 적지 않은 열은 남은 폭을 똑같이 나눈다', () => {
    renderTable();

    expect(
      screen.getByRole('table').style.getPropertyValue('--table-cols'),
    ).toBe('minmax(0,1fr) 4rem');
  });

  it('부품의 className이 기본 클래스를 이긴다', () => {
    renderTable();

    const header = screen.getAllByRole('rowgroup')[0];
    const cell = screen.getAllByRole('cell')[0];

    expect(header.classList.contains('static')).toBe(true);
    expect(header.classList.contains('sticky')).toBe(false);
    expect(cell.classList.contains('px-3')).toBe(true);
    expect(cell.classList.contains('px-4')).toBe(false);
  });
});
