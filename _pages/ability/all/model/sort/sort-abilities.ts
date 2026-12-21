import type { ListAbility } from '../ability';

// 이름순 정렬 규칙 (CLDR): 숫자 → 한글 → 영어
const NAME_COLLATOR = new Intl.Collator('ko', { numeric: true });

// 목록 순서는 이름순 하나다 (정렬 기준을 고르지 않는다).
// 이름이 같으면 특성 번호순으로 (번호는 화면에 없지만 동점 순서를 고정한다)
const sortAbilitiesByName = (
  abilities: readonly ListAbility[],
): ListAbility[] =>
  [...abilities].sort(
    (a, b) =>
      NAME_COLLATOR.compare(a.nameKo, b.nameKo) ||
      a.abilityNumber - b.abilityNumber,
  );

export { sortAbilitiesByName };
