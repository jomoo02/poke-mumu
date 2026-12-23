import type { ReactNode } from 'react';

interface CellContext<Row, Value> {
  // 줄의 원본 데이터는 row.original (TanStack Table과 같은 모양)
  row: { original: Row };
  // accessor로 고른 필드의 값
  getValue: () => Value;
}

interface AccessorOptions<Row, Value> {
  // 글자 또는 머리글을 그리는 함수
  header: ReactNode | (() => ReactNode);
  cell: (context: CellContext<Row, Value>) => ReactNode;
  // 열 너비 (grid 템플릿 값). 적지 않으면 남은 폭을 똑같이 나눈다
  width?: string;
  // 같은 필드로 열을 두 개 만들 때만 적는다. 기본은 필드 이름
  id?: string;
}

// 열 하나. 값의 타입은 accessor 안에서 확인이 끝나므로 여기에는 남기지 않는다 (열마다 값의 타입이 달라도 한 배열에 담긴다)
interface DataTableColumn<Row> {
  id: string;
  width?: string;
  header: ReactNode | (() => ReactNode);
  cell: (row: Row) => ReactNode;
}

/**
 * 열 선언 도우미. 줄 타입(Row)을 한 번만 적으면 필드 이름과 getValue()의 타입이 따라온다.
 * 선언 모양은 TanStack Table의 createColumnHelper와 같다. 정렬·필터·페이지 계산은 하지 않는다 (URL과 페이지의 훅이 맡는다)
 *
 *   const columnHelper = createColumnHelper<Move>();
 *
 *   export const columns = columnHelper.columns([
 *     columnHelper.accessor('nameKo', {
 *       header: '이름',
 *       cell: ({ getValue }) => <span>{getValue()}</span>,
 *     }),
 *   ]);
 */
export function createColumnHelper<Row>() {
  return {
    accessor<Key extends keyof Row & string>(
      key: Key,
      { header, cell, width, id = key }: AccessorOptions<Row, Row[Key]>,
    ): DataTableColumn<Row> {
      return {
        id,
        width,
        header,
        cell: (row) =>
          cell({ row: { original: row }, getValue: () => row[key] }),
      };
    },
    columns(
      columns: readonly DataTableColumn<Row>[],
    ): readonly DataTableColumn<Row>[] {
      return columns;
    },
  };
}

export const renderHeader = <Row>({ header }: DataTableColumn<Row>) =>
  typeof header === 'function' ? header() : header;

export const renderCell = <Row>({ cell }: DataTableColumn<Row>, row: Row) =>
  cell(row);

export type { DataTableColumn };
