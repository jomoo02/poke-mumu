import { createSearchMatcher } from '@/_shared/lib/search';

import type { Nature } from '../../config/nature';

// 가타카나 → 히라가나 (ァ U+30A1 ~ ヶ U+30F6를 0x60 앞으로). 일본어 이름은 히라가나로 저장돼 있어
// 'ヨウキ'로 쳐도 'ようき'(명랑)가 걸리게 한다. 장음 기호(ー)·반각 가타카나는 그대로 둔다
const toHiragana = (text: string): string =>
  text.replace(/[ァ-ヶ]/g, (char) =>
    String.fromCharCode(char.charCodeAt(0) - 0x60),
  );

// 한글·영문·일본어 이름 중 하나에 검색어가 들어 있으면 남긴다. 검색어가 비면 전부 남긴다
const filterNaturesByKeyword = (
  natures: readonly Nature[],
  keyword: string,
): readonly Nature[] => {
  const matches = createSearchMatcher(toHiragana(keyword));

  return natures.filter((nature) => matches(nature.ko, nature.en, nature.ja));
};

export { filterNaturesByKeyword };
