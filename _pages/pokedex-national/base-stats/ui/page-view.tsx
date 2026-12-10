'use client';

import { useRef } from 'react';

import {
  useReloadScrollRestoration,
  useScrollToResultsTop,
} from '@/_shared/lib/list-scroll';
import { Table } from '@/_shared/ui/data-table';
import { ListResultEmpty } from '@/_shared/ui/list-result-empty';
import { PaginationNav } from '@/_shared/ui/pagination';
import ScrollToTopButton from '@/_shared/ui/scroll-to-top-button';

import type { BaseStatsPoke } from '../model/poke';
import { usePokeResults } from '../model/poke-results';
import { useFilterParam } from '../model/filter';
import { useSortParam } from '../model/sort';
import PokedexCardList from './pokedex-card-list';
import { POKEDEX_TABLE_COLUMNS } from './pokedex-table-columns';
import Toolbar from './toolbar';

const getPokeKey = (poke: BaseStatsPoke) => poke.pokeKey;

interface PageViewProps {
  pokes: BaseStatsPoke[];
}

export default function PageView({ pokes }: PageViewProps) {
  const { sortState, toggleSort, selectKey, selectOrder } = useSortParam();

  const { pagePokes, page, totalPages, totalCount } = usePokeResults(pokes);
  const { resetFilters } = useFilterParam();

  // 초기화는 검색어와 필터를 함께 지운다
  const empty = (
    <ListResultEmpty subject="포켓몬" onResetFilters={resetFilters} />
  );

  useReloadScrollRestoration();

  // 조건·페이지가 바뀌면 결과 위로 올린다
  const sectionRef = useRef<HTMLElement>(null);

  useScrollToResultsTop(pagePokes, sectionRef);

  return (
    <>
      <ScrollToTopButton />
      <div className="flex flex-col">
        <section
          ref={sectionRef}
          // 툴바 → 콘텐츠(카드·표) 12px · md 이상 24px (기술 목록과 같다)
          className="flex flex-col w-full scroll-mt-(--header-height) gap-y-3 md:gap-y-6"
        >
          {/* 검색 / 필터 / 개수 · 정렬 / 고른 칩 */}
          <Toolbar
            resultCount={totalCount}
            sort={{
              sortState,
              onSelectKey: selectKey,
              onSelectOrder: selectOrder,
            }}
          />

          {/* 결과가 없으면 카드 목록은 안내로 바꾸고, 표는 머리글을 남긴 채 본문에 안내를 보인다 */}
          <div className="lg:hidden">
            {totalCount === 0 ? empty : <PokedexCardList pokes={pagePokes} />}
          </div>
          <div className="hidden lg:block">
            <Table
              columns={POKEDEX_TABLE_COLUMNS}
              rows={pagePokes}
              getRowKey={getPokeKey}
              sortState={sortState}
              onSort={toggleSort}
              empty={empty}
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
