'use client';

import { useRef } from 'react';

import {
  useReloadScrollRestoration,
  useScrollToResultsTop,
} from '@/_shared/lib/list-scroll';
import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  Table,
  TableBody,
  TableEmpty,
  TableHeader,
  TableRows,
} from '@/_shared/ui/data-table';
import {
  ListResultEmpty,
  ListResultEmptyDescription,
  ListResultEmptyIcon,
  ListResultEmptyReset,
  ListResultEmptyTitle,
} from '@/_shared/ui/list-result-empty';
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
  const { clearKeyword } = useKeywordParam();
  const { resetFilters } = useFilterParam();

  useReloadScrollRestoration();

  // 조건·페이지가 바뀌면 결과 위로 올린다 (빈 결과 초기화 뒤 포커스를 찾는 범위이기도 하다)
  const sectionRef = useRef<HTMLElement>(null);

  // 초기화는 검색어와 필터를 함께 지운다 (정렬은 둔다)
  const resetAll = () => {
    clearKeyword();
    resetFilters();
  };

  const empty = (
    <ListResultEmpty>
      <ListResultEmptyIcon />
      <ListResultEmptyTitle>검색 결과가 없어요</ListResultEmptyTitle>
      <ListResultEmptyDescription>
        조건에 맞는 포켓몬을 찾지 못했어요
      </ListResultEmptyDescription>
      <ListResultEmptyReset onReset={resetAll} focusRootRef={sectionRef} />
    </ListResultEmpty>
  );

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
            <Table columns={POKEDEX_TABLE_COLUMNS}>
              <TableHeader
                columns={POKEDEX_TABLE_COLUMNS}
                sortState={sortState}
                onSort={toggleSort}
              />
              <TableBody>
                {pagePokes.length === 0 ? (
                  <TableEmpty colSpan={POKEDEX_TABLE_COLUMNS.length}>
                    {empty}
                  </TableEmpty>
                ) : (
                  <TableRows
                    rows={pagePokes}
                    columns={POKEDEX_TABLE_COLUMNS}
                    getRowKey={getPokeKey}
                  />
                )}
              </TableBody>
            </Table>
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
