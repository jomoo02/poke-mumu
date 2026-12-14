import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import type { ReactNode } from 'react';

import { Table, TableBody, TableEmpty } from './table';
import { TableHeader } from './table-header';
import { TableRows } from './table-row';
import {
  TableHeaderSkeleton,
  TableRowsSkeleton,
  TableSkeleton,
} from './table-skeleton';
import type { SortState, TableColumn } from './table-column';

interface Row {
  id: string;
  name: string;
  power: number;
}

type SortKey = 'name' | 'power';

const COLUMNS: readonly TableColumn<Row, SortKey>[] = [
  {
    id: 'name',
    header: '이름',
    width: '1fr',
    sortKey: 'name',
    cell: (row) => row.name,
  },
  { id: 'memo', header: '메모', width: '2fr', cell: () => '-' },
  {
    id: 'power',
    header: '위력',
    width: '4rem',
    align: 'right',
    sortKey: 'power',
    cell: (row) => row.power,
  },
];

const ROWS: readonly Row[] = [
  { id: 'a', name: '몸통박치기', power: 40 },
  { id: 'b', name: '화염방사', power: 90 },
];

const SORT_STATE: SortState<SortKey> = { sort: 'power', order: 'desc' };

interface RenderOptions {
  rows?: readonly Row[];
  onSort?: (sortKey: SortKey) => void;
  empty?: ReactNode;
  rowHeight?: string;
}

// 쓰는 쪽과 같은 조립: 줄이 없으면 빈 칸, 있으면 줄들
const renderTable = ({
  rows = ROWS,
  onSort = () => {},
  empty,
  rowHeight,
}: RenderOptions = {}) =>
  render(
    <Table columns={COLUMNS} rowHeight={rowHeight}>
      <TableHeader columns={COLUMNS} sortState={SORT_STATE} onSort={onSort} />
      <TableBody>
        {rows.length === 0 ? (
          <TableEmpty colSpan={COLUMNS.length}>{empty}</TableEmpty>
        ) : (
          <TableRows
            rows={rows}
            columns={COLUMNS}
            getRowKey={(row) => row.id}
          />
        )}
      </TableBody>
    </Table>,
  );

afterEach(cleanup);

describe('Table', () => {
  it('머리글은 열 정의 순서대로 그린다', () => {
    renderTable();

    expect(
      screen.getAllByRole('columnheader').map((el) => el.textContent),
    ).toEqual(['이름', '메모', '위력']);
  });

  it('행은 rows 순서대로, 셀은 열 정의의 cell로 그린다', () => {
    renderTable();

    const bodyRows = screen.getAllByRole('row').slice(1);

    expect(
      bodyRows.map((row) =>
        Array.from(row.children, (cell) => cell.textContent),
      ),
    ).toEqual([
      ['몸통박치기', '-', '40'],
      ['화염방사', '-', '90'],
    ]);
  });

  it('지금 정렬 열만 aria-sort 방향, 다른 정렬 열은 none, 정렬 없는 열은 aria-sort가 없다', () => {
    renderTable();

    const [name, memo, power] = screen.getAllByRole('columnheader');

    expect(power.getAttribute('aria-sort')).toBe('descending');
    expect(name.getAttribute('aria-sort')).toBe('none');
    expect(memo.hasAttribute('aria-sort')).toBe(false);
  });

  it('정렬 머리글을 누르면 그 열의 sortKey로 onSort를 부른다', () => {
    const onSort = vi.fn();
    renderTable({ onSort });

    fireEvent.click(screen.getByRole('button', { name: '이름' }));

    expect(onSort).toHaveBeenCalledWith('name');
    expect(screen.queryByRole('button', { name: '메모' })).toBeNull();
  });

  it('빈 칸은 머리글을 남긴 채 본문 자리에 열 전체 너비로 보인다', () => {
    renderTable({ rows: [], empty: '결과 없음' });

    expect(screen.getAllByRole('columnheader')).toHaveLength(3);
    expect(screen.getByRole('cell').textContent).toBe('결과 없음');
    expect(screen.getByRole('cell').getAttribute('aria-colspan')).toBe('3');
  });

  it('열 너비·줄 높이를 CSS 변수로 건다 (줄 높이 기본 72px)', () => {
    renderTable();

    const table = screen.getByRole('table');

    expect(table.style.getPropertyValue('--table-cols')).toBe('1fr 2fr 4rem');
    expect(table.style.getPropertyValue('--table-row-height')).toBe('4.5rem');
  });

  it('rowHeight를 넘기면 그 줄 높이를 쓴다', () => {
    renderTable({ rowHeight: '5rem' });

    expect(
      screen.getByRole('table').style.getPropertyValue('--table-row-height'),
    ).toBe('5rem');
  });
});

describe('TableSkeleton', () => {
  it('표와 같은 열 너비·줄 높이 변수를 쓰고 rowCount만큼 줄을 그린다', () => {
    const { container } = render(
      <TableSkeleton columns={COLUMNS} rowHeight="5rem">
        <TableHeaderSkeleton columns={COLUMNS} />
        <TableRowsSkeleton columns={COLUMNS} rowCount={4} />
      </TableSkeleton>,
    );

    const root = container.firstElementChild as HTMLElement;

    expect(root.getAttribute('aria-hidden')).toBe('true');
    expect(root.style.getPropertyValue('--table-cols')).toBe('1fr 2fr 4rem');
    expect(root.style.getPropertyValue('--table-row-height')).toBe('5rem');
    // 머리글 묶음 1 + 본문 줄 4
    expect(root.children).toHaveLength(5);
  });
});
