'use client';

import { useRef } from 'react';

import { useKeywordParam } from '@/_shared/lib/list-url-state';
import {
  ListResultEmpty,
  ListResultEmptyDescription,
  ListResultEmptyIcon,
  ListResultEmptyReset,
  ListResultEmptyTitle,
} from '@/_shared/ui/list-result-empty';
import { ListToolbar, ListToolbarSearch } from '@/_shared/ui/list-toolbar';

import { NATURES } from '../config/nature';
import { filterNaturesByKeyword } from '../model/search';
import { NatureResults } from './nature-results';

// 검색 (?search=) + 성격 목록. 정렬·필터·페이지 없음
export default function PageView() {
  const { keyword, setKeyword, clearKeyword } = useKeywordParam();

  const natures = filterNaturesByKeyword(NATURES, keyword);

  // 빈 결과의 초기화 뒤 포커스를 찾는 범위 (필터가 없어 검색창으로 간다)
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} className="flex w-full flex-col gap-y-6">
      <ListToolbar>
        <ListToolbarSearch
          value={keyword}
          onCommit={setKeyword}
          placeholder="명랑, Jolly, ようき"
          label="성격 검색 (한글·영문·일본어)"
        />
      </ListToolbar>
      <NatureResults
        natures={natures}
        empty={
          <ListResultEmpty>
            <ListResultEmptyIcon />
            <ListResultEmptyTitle>검색 결과가 없어요</ListResultEmptyTitle>
            <ListResultEmptyDescription>
              이름에 맞는 성격을 찾지 못했어요
            </ListResultEmptyDescription>
            <ListResultEmptyReset
              onReset={clearKeyword}
              focusRootRef={sectionRef}
            />
          </ListResultEmpty>
        }
      />
    </section>
  );
}
