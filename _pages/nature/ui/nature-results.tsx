import type { ReactNode } from 'react';

import type { Nature } from '../config/nature';

import NatureList from './nature-list';
import { NatureTable } from './nature-table';

interface NatureResultsProps {
  natures: readonly Nature[];
  // 결과가 없을 때 안내. 목록은 그 자리를 대신하고, 표는 머리글을 남기고 본문 자리에 둔다 (기술 목록과 같다)
  empty: ReactNode;
}

// 성격 목록: lg 미만은 한 줄 목록, lg 이상은 표
export function NatureResults({ natures, empty }: NatureResultsProps) {
  return (
    <>
      <div className="lg:hidden">
        {natures.length === 0 ? empty : <NatureList natures={natures} />}
      </div>
      <NatureTable
        natures={natures}
        empty={empty}
        className="hidden lg:block"
      />
    </>
  );
}
