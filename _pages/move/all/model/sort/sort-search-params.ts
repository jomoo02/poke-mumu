import { parseAsStringLiteral } from 'nuqs/server';

import { DEFAULT_SORT, SORT_KEYS, SORT_ORDERS } from '@/_entities/move';

// 정렬 (?sort=&order=). 기본 정렬(이름순)은 URL에 쓰지 않는다
const sortSearchParams = {
  sort: parseAsStringLiteral(SORT_KEYS).withDefault(DEFAULT_SORT.sort),
  // 방향은 기본값을 두지 않는다: 없으면 그 기준의 첫 방향 (fromSortParams)
  order: parseAsStringLiteral(SORT_ORDERS),
};

export { sortSearchParams };
