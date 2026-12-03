'use client';

import { Fragment, useId, type ReactNode } from 'react';

import {
  MOVE_FILTER_GROUPS,
  MOVE_FILTER_GROUP_TITLE,
  useFilterOptions,
  useFilterParam,
  type MoveFilterGroup,
} from '../../model/filter';
import { FilterOption } from './base';
import OptionIcon from './option-icon';

/**
 * 통합 필터 내용: 필터 그룹을 모두 펼쳐 둔다 (아코디언 없음).
 * 선택지 한 줄 3개 (드로어·다이얼로그 공통), 화면 344px 이하는 2개
 */
export default function AllFilterBody() {
  const { filter } = useFilterParam();

  return MOVE_FILTER_GROUPS.map((group, index) => (
    <Fragment key={group}>
      {index > 0 && (
        <div aria-hidden className="my-4 h-px shrink-0 bg-border" />
      )}
      <GroupSection
        title={MOVE_FILTER_GROUP_TITLE[group]}
        count={filter[group].length}
      >
        <GroupOptionList group={group} />
      </GroupSection>
    </Fragment>
  ));
}

function GroupSection({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: ReactNode;
}) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="flex flex-col gap-4 py-2 first:pt-0"
    >
      <h3 id={titleId} className="text-base font-semibold">
        {count > 0 ? `${title} (${count})` : title}
      </h3>
      {children}
    </section>
  );
}

// 그룹 하나의 선택지 버튼 [아이콘 이름]. 고르는 즉시 반영
function GroupOptionList({ group }: { group: MoveFilterGroup }) {
  const options = useFilterOptions();
  const { filter, toggleFilter } = useFilterParam();

  return (
    <div
      role="group"
      aria-label={MOVE_FILTER_GROUP_TITLE[group]}
      // max-[345px]은 345px 미만 (344px까지 2열)
      className="grid grid-cols-3 gap-2.5 max-[370px]:grid-cols-2"
    >
      {options[group].map((option) => (
        <FilterOption
          key={option.value}
          pressed={filter[group].includes(option.value)}
          onPressedChange={() => toggleFilter(group, option.value)}
          className="w-full min-w-0 gap-1.5 rounded-4xl px-3"
        >
          <OptionIcon option={option} className="size-6.25" />
          <span className="flex-1 truncate">{option.label}</span>
        </FilterOption>
      ))}
    </div>
  );
}
