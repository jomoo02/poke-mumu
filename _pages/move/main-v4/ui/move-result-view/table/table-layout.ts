import type { CSSProperties } from 'react';

import { cn } from '@/_shared/lib/cn';

import type { ColumnAlign } from './table-column';

// 머리글·행·스켈레톤이 같은 값을 써야 로딩 전후로 열과 높이가 움직이지 않는다

// 모든 줄(머리글·행)이 같은 grid 템플릿을 쓴다. 템플릿 값은 --table-cols (getTableColsStyle)
const GRID_ROW_CLASS_NAME = cn('grid grid-cols-(--table-cols) items-center');

// 머리글 묶음: 스크롤해도 사이트 헤더 바로 아래 붙어 있는다
const HEADER_GROUP_CLASS_NAME = cn('sticky top-(--header-height) z-10');

// 머리글 줄: 높이 44, 흰 배경 + 아래 선
const HEADER_ROW_CLASS_NAME = cn(
  'h-11 border-b bg-background text-sm font-medium whitespace-nowrap text-foreground',
);

// 본문 줄: 높이 72 고정 (셀 내용이 두 줄까지라 어느 폭에서도 넘치지 않는다).
// relative: 셀 안의 행 전체 링크(after:absolute inset-0)가 줄 전체를 덮는 기준.
// hover는 실제 줄(TableRow)에만 붙인다 (스켈레톤 줄은 회색이 되면 안 된다)
const BODY_ROW_CLASS_NAME = cn(
  'relative h-18 border-b bg-background last:border-b-0',
);

// 셀·머리글 칸 공통 좌우 여백
const CELL_CLASS_NAME = cn('min-w-0 px-4');

// 본문 셀 글자 크기 (머리글은 text-sm)
const BODY_CELL_CLASS_NAME = cn('text-md');

// 가로 정렬. right: 글자는 text-right, 블록(정렬 버튼·스켈레톤 막대)은 flex 끝으로
const ALIGN_CLASS_NAME: Record<ColumnAlign, string> = {
  left: cn(''),
  right: cn('flex justify-end text-right'),
};

// Tailwind는 실행 중에 조립한 클래스를 만들지 못하므로 열 너비는 CSS 변수로 넘긴다
const getTableColsStyle = (
  columns: readonly { width: string }[],
): CSSProperties =>
  ({
    '--table-cols': columns.map((column) => column.width).join(' '),
  }) as CSSProperties;

export {
  ALIGN_CLASS_NAME,
  BODY_CELL_CLASS_NAME,
  BODY_ROW_CLASS_NAME,
  CELL_CLASS_NAME,
  GRID_ROW_CLASS_NAME,
  HEADER_GROUP_CLASS_NAME,
  HEADER_ROW_CLASS_NAME,
  getTableColsStyle,
};
