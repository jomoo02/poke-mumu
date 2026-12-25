import { cn } from '@/_shared/lib/cn';

import { getNaturesByIncrease, getNatureStats } from '../model/nature';
import NatureStatDirection from './nature-stat-direction';

// 왼쪽 위 빈칸을 뺀 35칸이 함께 쓰는 상자
const CELL_CLASS_NAME = cn(
  'flex min-w-0 items-center justify-center rounded-lg font-medium',
);

// 첫 행(하락)과 첫 열(상승)의 머리글 칸. 회색 배경으로 성격 칸과 구분한다
const HEAD_CLASS_NAME = cn(CELL_CLASS_NAME, 'bg-muted/50 text-sm');

/**
 * 능력치 보정 격자 (md 이상): 머리글을 포함한 6×6칸. 행 = 상승, 열 = 하락, 대각선은 상승과 하락이 같은 성격.
 * 누를 수 없는 칸이라 마우스를 올려도 반응하지 않는다.
 * 줄(role="row")은 contents라 자리를 차지하지 않는다: 칸은 모두 바깥 grid에 놓이고, 보조기술은 표로 읽는다
 */
export default function NatureStatGrid() {
  return (
    <div
      role="table"
      aria-label="성격 표: 행은 상승 능력치, 열은 하락 능력치"
      className="grid grid-cols-6 gap-2"
    >
      <div role="row" className="contents">
        {/* 왼쪽 위는 상자 없이 비운다: 방향은 화살표가 알려 준다. h-11이 머리글 줄의 높이다 */}
        <div role="columnheader" className="h-11">
          <span className="sr-only">상승 능력치</span>
        </div>
        {getNatureStats().map((decrease) => (
          <div key={decrease} role="columnheader" className={HEAD_CLASS_NAME}>
            <NatureStatDirection stat={decrease} direction="down" />
          </div>
        ))}
      </div>
      {getNatureStats().map((increase) => (
        <div key={increase} role="row" className="contents">
          <div role="rowheader" className={cn(HEAD_CLASS_NAME, 'h-11')}>
            <NatureStatDirection stat={increase} direction="up" />
          </div>
          {getNaturesByIncrease(increase).map((nature) => (
            <div
              key={nature.identifier}
              role="cell"
              className={cn(
                CELL_CLASS_NAME,
                'text-md leading-tight break-keep border shadow-xs',
              )}
            >
              {nature.nameKo}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
