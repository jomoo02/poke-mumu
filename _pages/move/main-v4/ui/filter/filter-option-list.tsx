import { DamageClassIcon } from '@/_entities/damage-class';
import { TypeIcon } from '@/_entities/type';

import {
  MOVE_FILTER_GROUP_TITLE,
  useFilterOptions,
  useFilterParam,
  type MoveFilterGroup,
  type MoveFilterOption,
} from '../../model/filter';
import { FilterTile, FilterTileGrid } from './base';

interface FilterOptionListProps {
  group: MoveFilterGroup;
  // 타일 묶음에 붙는다 (줄 수 grid-cols-N 등)
  className?: string;
}

// 그룹 하나의 선택지 타일 [아이콘 / 이름]. 고르는 즉시 반영
export default function FilterOptionList({
  group,
  className,
}: FilterOptionListProps) {
  const options = useFilterOptions();
  const { filter, toggleFilter } = useFilterParam();

  return (
    <FilterTileGrid
      aria-label={MOVE_FILTER_GROUP_TITLE[group]}
      className={className}
    >
      {options[group].map((option) => (
        <FilterTile
          key={option.value}
          pressed={filter[group].includes(option.value)}
          onPressedChange={() => toggleFilter(group, option.value)}
          label={option.label}
          icon={<OptionIcon option={option} />}
        />
      ))}
    </FilterTileGrid>
  );
}

// 선택지 아이콘 (타입 또는 분류, 28px). 없으면 null
function OptionIcon({ option }: { option: MoveFilterOption }) {
  if (option.type) {
    return <TypeIcon type={option.type} decorative />;
  }

  if (option.damageClass) {
    return <DamageClassIcon damageClass={option.damageClass} decorative />;
  }

  return null;
}
