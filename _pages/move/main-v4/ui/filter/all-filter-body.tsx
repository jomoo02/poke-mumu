'use client';

import { Fragment, useId, type ReactNode } from 'react';

import {
  MOVE_FILTER_GROUPS,
  MOVE_FILTER_GROUP_TITLE,
  useFilterParam,
} from '../../model/filter';
import FilterOptionListV2 from './filter-option-list-v2';

/**
 * 통합 필터 내용: 필터 그룹을 모두 펼쳐 둔다 (아코디언 없음).
 * 선택지 한 줄 3개 (드로어·다이얼로그 공통)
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
        <FilterOptionListV2 group={group} />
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
    <section aria-labelledby={titleId} className="flex flex-col gap-3">
      <h3 id={titleId} className="text-base font-semibold">
        {count > 0 ? `${title} (${count})` : title}
      </h3>
      {children}
    </section>
  );
}
