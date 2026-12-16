import type { ReactNode } from 'react';

import type { Nature } from '../config/nature';

import { NatureCompactTable } from './nature-compact-table';
import { NatureTable } from './nature-table';

interface NatureResultsProps {
  natures: readonly Nature[];
  // 결과가 없을 때 안내. 두 표 모두 머리글을 남기고 본문 자리에 둔다 (기술 목록과 같다)
  empty: ReactNode;
}

// 성격 목록: lg 미만은 3열 표, lg 이상은 5열 표
export function NatureResults({ natures, empty }: NatureResultsProps) {
  return (
    <>
      <NatureCompactTable
        natures={natures}
        empty={empty}
        className="lg:hidden"
      />
      <NatureTable
        natures={natures}
        empty={empty}
        className="hidden lg:block"
      />
    </>
  );
}
