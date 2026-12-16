import {
  ListToolbar,
  ListToolbarSearchSkeleton,
} from '@/_shared/ui/list-toolbar';

import { NATURES } from '../config/nature';
import { NatureResults } from './nature-results';

// URL(검색어)을 읽기 전: 검색창 자리만 비우고 목록은 25개 전체를 그대로 그린다 (데이터가 고정이라).
// 간격은 PageView와 같게 둔다: 다르면 바뀔 때 목록이 움직인다
export default function PageViewSkeleton() {
  return (
    <div className="flex w-full flex-col gap-y-6">
      <ListToolbar>
        <ListToolbarSearchSkeleton />
      </ListToolbar>
      {/* 25개 전체라 빈 결과가 없다 */}
      <NatureResults natures={NATURES} empty={null} />
    </div>
  );
}
