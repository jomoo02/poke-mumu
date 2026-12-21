import { createSearchMatcher } from '@/_shared/lib/search';

import type { ListAbility } from '../ability';

// 한국어 이름에 검색어가 들어 있으면 남긴다. 검색어가 비면 전부 남긴다.
// 목록에 보이지 않는 언어(영어·일본어)로는 찾지 않는다 (2026-12-18 사용자 결정)
const filterAbilitiesByKeyword = (
  abilities: ListAbility[],
  keyword: string,
): ListAbility[] => {
  const matches = createSearchMatcher(keyword);

  return abilities.filter((ability) => matches(ability.nameKo));
};

export { filterAbilitiesByKeyword };
