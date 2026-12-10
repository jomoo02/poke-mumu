'use client';

import { Fragment, useId, type ReactNode } from 'react';

import FilterChoiceList from './filter-choice-list';
import type { FilterView } from './filter-view';

/**
 * 통합 필터 내용: 필터 그룹을 모두 펼쳐 둔다 (아코디언 없음). 그룹 사이는 구분선
 */
export default function AllFilterBody<G extends string>({
  filter,
}: {
  filter: FilterView<G>;
}) {
  return filter.groups.map((group, index) => (
    <Fragment key={group.group}>
      {index > 0 && (
        <div aria-hidden className="my-4 h-px shrink-0 bg-border" />
      )}
      <GroupSection title={group.title} count={group.selectedCount}>
        <FilterChoiceList
          group={group}
          place="panel"
          onToggle={filter.onToggle}
        />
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
