import type { ListAbility } from '../../model/ability';
import AbilityCard from './ability-card';

interface AbilityListProps {
  abilities: ListAbility[];
}

// 카드 목록: 1열 → sm 2열 → lg 3열
export default function AbilityList({ abilities }: AbilityListProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {abilities.map((ability) => (
        <li key={ability.identifier}>
          <AbilityCard ability={ability} />
        </li>
      ))}
    </ul>
  );
}
