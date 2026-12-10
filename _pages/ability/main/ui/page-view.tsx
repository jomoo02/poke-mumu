'use client';

import { useRef } from 'react';

import {
  useReloadScrollRestoration,
  useScrollToResultsTop,
} from '@/_shared/lib/list-scroll';
import { Table } from '@/_shared/ui/data-table';
import { SortPanel } from '@/_shared/ui/sort-menu';
import { PaginationNav } from '@/_shared/ui/pagination';
import ScrollToTopButton from '@/_shared/ui/scroll-to-top-button';

import type { ListAbility } from '../model/ability';
import { useAbilityResults } from '../model/ability-results';
import {
  SORT_OPTIONS,
  getOrderOptions,
  getSortLabel,
  useSortParam,
} from '../model/sort';
import AbilityList from './ability-list';
import { ABILITY_TABLE_COLUMNS } from './ability-table-columns';
import ResultCount from './result-count';
import ResultEmpty from './result-empty';
import Toolbar from './toolbar';

const getAbilityKey = (ability: ListAbility) => ability.identifier;

interface PageViewProps {
  abilities: ListAbility[];
}

export default function PageView({ abilities }: PageViewProps) {
  const { sortState, toggleSort, selectKey, selectOrder } = useSortParam();

  const { pageAbilities, page, totalPages, totalCount } =
    useAbilityResults(abilities);

  useReloadScrollRestoration();

  // 조건·페이지가 바뀌면 결과 위로 올린다
  const sectionRef = useRef<HTMLElement>(null);

  useScrollToResultsTop(pageAbilities, sectionRef);

  return (
    <>
      <ScrollToTopButton />
      <div className="flex flex-col">
        <Toolbar />
        <section
          ref={sectionRef}
          className="flex flex-col gap-y-4 w-full scroll-mt-(--header-height)"
        >
          {/* 결과 줄: 개수 + 정렬(lg 미만). lg 이상은 개수만, 정렬은 표 머리글로 한다 */}
          <div className="h-9 flex items-center justify-between gap-3">
            <ResultCount count={totalCount} />
            <div className="lg:hidden">
              <SortPanel
                sortState={sortState}
                options={SORT_OPTIONS}
                getOrderOptions={getOrderOptions}
                sortLabel={getSortLabel(sortState)}
                onSelectKey={selectKey}
                onSelectOrder={selectOrder}
              />
            </div>
          </div>

          {/* 결과가 없으면 목록은 안내로 바꾸고, 표는 머리글을 남긴 채 본문에 안내를 보인다 */}
          <div className="lg:hidden">
            {totalCount === 0 ? (
              <ResultEmpty />
            ) : (
              <AbilityList abilities={pageAbilities} />
            )}
          </div>
          <div className="hidden lg:block">
            <Table
              columns={ABILITY_TABLE_COLUMNS}
              rows={pageAbilities}
              getRowKey={getAbilityKey}
              sortState={sortState}
              onSort={toggleSort}
              empty={<ResultEmpty />}
            />
          </div>
          {totalCount > 0 && (
            <PaginationNav
              page={page}
              totalPages={totalPages}
              className="mt-3"
            />
          )}
        </section>
      </div>
    </>
  );
}
