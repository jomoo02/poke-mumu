import {
  ListToolbar,
  ListToolbarSearchSkeleton,
} from '@/_shared/ui/list-toolbar';

import { ABILITY_SEARCH_CLASS_NAME } from './ability-search-layout';
import AbilityListSkeleton from './ability-list/skeleton';

// 화면을 채울 만큼만 그린다 (실제 한 페이지는 PAGE_SIZE개)
const CARD_COUNT = 12;

// PageView와 같은 구조·크기로 자리를 잡는다 (App Shell에 들어가는 로딩 화면): 검색 / 카드
export default function PageViewSkeleton() {
  return (
    <div className="flex flex-col gap-y-6">
      <span role="status" className="sr-only">
        특성 목록을 불러오는 중
      </span>
      <ListToolbar aria-hidden className="justify-between">
        <ListToolbarSearchSkeleton className={ABILITY_SEARCH_CLASS_NAME} />
      </ListToolbar>
      <div aria-hidden>
        <AbilityListSkeleton count={CARD_COUNT} />
      </div>
    </div>
  );
}
