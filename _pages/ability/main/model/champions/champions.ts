import type { ListAbility } from '../ability';

// '챔피언스에서 처음 등장' 토글: 켜면 챔피언스에서 처음 나온 특성(ability.is_champions)만 남긴다
const filterChampionsAbilities = (
  abilities: ListAbility[],
  championsOnly: boolean,
): ListAbility[] =>
  championsOnly
    ? abilities.filter((ability) => ability.isChampions)
    : abilities;

export { filterChampionsAbilities };
