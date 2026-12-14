'use client';

import type { ReactNode } from 'react';

import { MAX_MD_QUERY, MD_QUERY } from '@/_shared/lib/breakpoint';

import { FilterDialog } from './filter-dialog';
import { FilterDrawer } from './filter-drawer';
import { ALL_FILTER_TRIGGER_CLASS_NAME } from './filter-trigger';

interface AllFilterProps {
  // 패널 제목·트리거 접근 이름
  title?: string;
  // 고른 값 수 (트리거를 채운다)
  selectedCount: number;
  // 아래 닫기 버튼 문구 ('120개 보기')
  resultLabel: string;
  // 아래 초기화 버튼 (켜진 필터가 없으면 막는다)
  canReset: boolean;
  onReset: () => void;
  // 패널 내용 (FilterSection들)
  children: ReactNode;
}

/**
 * 통합 필터 [⚙]: 섹션을 모두 펼친 패널. md 미만은 드로어, md 이상은 다이얼로그.
 * 둘 다 그리고 트리거를 CSS로 하나만 보인다 (첫 화면부터 맞는 트리거). 닫힌 패널은 트리거만 그린다
 */
export function AllFilter({
  title = '필터',
  selectedCount,
  resultLabel,
  canReset,
  onReset,
  children,
}: AllFilterProps) {
  const panelProps = { title, selectedCount, resultLabel, canReset, onReset };

  return (
    <>
      <FilterDrawer
        {...panelProps}
        media={MAX_MD_QUERY}
        triggerClassName={ALL_FILTER_TRIGGER_CLASS_NAME.drawer}
      >
        {children}
      </FilterDrawer>
      <FilterDialog
        {...panelProps}
        media={MD_QUERY}
        triggerClassName={ALL_FILTER_TRIGGER_CLASS_NAME.dialog}
      >
        {children}
      </FilterDialog>
    </>
  );
}
