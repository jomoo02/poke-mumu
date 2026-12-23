import type { ReactNode } from 'react';

import type { Nature } from '../config/nature';
import { NATURE_COLUMNS, NATURE_COMPACT_COLUMNS } from './nature-columns';
import { NatureTable } from './nature-table';

interface NatureResultsProps {
  natures: readonly Nature[];
  // 결과가 없을 때 안내. 표(최대 896px) 대신 본문 전체 폭의 가운데에 둔다: 표 안에 두면 넓은 화면에서 왼쪽으로 치우친다
  empty: ReactNode;
}

// 성격 목록: lg 미만은 3열 표, lg 이상은 5열 표. 글자가 짧아 열이 너무 벌어지지 않게 최대 896px로 둔다
export function NatureResults({ natures, empty }: NatureResultsProps) {
  if (natures.length === 0) return empty;

  return (
    <div className="w-full max-w-4xl">
      <NatureTable
        columns={NATURE_COMPACT_COLUMNS}
        natures={natures}
        className="lg:hidden"
      />
      <NatureTable
        columns={NATURE_COLUMNS}
        natures={natures}
        className="hidden lg:block"
      />
    </div>
  );
}
