'use client';

import {
  createContext,
  use,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { XIcon } from 'lucide-react';

import { cn } from '@/_shared/lib/cn';
import {
  SCROLL_FADE_CLASS_NAME,
  useScrollEdges,
} from '@/_shared/lib/use-scroll-edges';
import { Button } from '@/_shared/ui/button';

import { focusVisibleFilterTrigger } from './focus-filter-trigger';

const CHIP_SELECTOR = '[data-slot=filter-chip]';

// 칩을 지운 뒤 옮길 포커스 (칩들이 함께 쓰는 동작 상태. 칩 데이터는 담지 않는다)
interface FilterChipsContextValue {
  // 지운 칩의 자리. 칩 수가 줄어든 다음 렌더에 그 자리의 칩(없으면 앞 칩)으로, 다 지웠으면 [⚙]로 옮긴다
  focusAfterRemove: (index: number) => void;
  // 지운 칩 요소가 칩 줄에서 몇 번째인지
  indexOf: (chip: HTMLElement) => number;
}

const FilterChipsContext = createContext<FilterChipsContextValue | null>(null);

function useFilterChipsContext() {
  const context = use(FilterChipsContext);

  if (context === null) {
    throw new Error('FilterChip은 FilterChips 안에서 쓴다');
  }

  return context;
}

interface FilterChipsProps {
  // 칩을 모두 지운 뒤 포커스를 돌려줄 통합 필터 [⚙]가 들어 있는 영역 (툴바)
  focusRootRef: RefObject<HTMLElement | null>;
  // FilterChipList · FilterChipsClear
  children: ReactNode;
}

/**
 * 고른 값 칩 줄: [불꽃 ✕][물 ✕] 모두 지우기.
 * 칩을 지우면 그 자리의 다음 칩(없으면 앞 칩)으로, 모두 지우면 [⚙]로 포커스를 옮긴다 (누른 칩이 사라지므로)
 */
export function FilterChips({ focusRootRef, children }: FilterChipsProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  // 지운 칩의 자리와 그때의 칩 수. 칩 수가 줄어든 렌더에서 포커스를 옮긴다
  const [pending, setPending] = useState<{
    index: number;
    count: number;
  } | null>(null);

  const getChips = () =>
    Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>(CHIP_SELECTOR) ?? [],
    );

  // 칩은 쓰는 쪽 상태(URL)가 바뀐 뒤에 줄어든다: 그때 새 children으로 다시 그려지므로 children이 바뀔 때마다 확인한다
  useEffect(() => {
    if (pending === null) {
      return;
    }

    const chips = getChips();

    if (chips.length >= pending.count) {
      return;
    }

    setPending(null);

    if (chips.length === 0) {
      const focusRoot = focusRootRef.current;

      if (focusRoot) {
        focusVisibleFilterTrigger(focusRoot);
      }

      return;
    }

    chips[Math.min(pending.index, chips.length - 1)]?.focus();
  }, [pending, children, focusRootRef]);

  const context: FilterChipsContextValue = {
    focusAfterRemove: (index) =>
      setPending({ index, count: getChips().length }),
    indexOf: (chip) => getChips().indexOf(chip),
  };

  return (
    <FilterChipsContext value={context}>
      <div
        ref={rootRef}
        data-slot="filter-chips"
        className="flex min-w-0 flex-1 items-center gap-1.5 lg:items-start"
      >
        {children}
      </div>
    </FilterChipsContext>
  );
}

// 칩들: 모바일은 한 줄 가로 스크롤, lg 이상은 줄바꿈
export function FilterChipList({ children }: { children: ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const edges = useScrollEdges(scrollRef);

  return (
    <div
      ref={scrollRef}
      data-slot="filter-chip-list"
      data-fade-start={edges.start || undefined}
      data-fade-end={edges.end || undefined}
      className={cn(
        '-m-1 flex min-w-0 items-center gap-1.5 overflow-x-auto p-1 no-scrollbar lg:flex-wrap lg:overflow-visible',
        SCROLL_FADE_CLASS_NAME,
      )}
    >
      {children}
    </div>
  );
}

interface FilterChipProps {
  // 칩 글자 ('불꽃'). 접근 이름은 '불꽃 필터 지우기'
  label: string;
  onRemove: () => void;
}

// 고른 값 하나 [불꽃 ✕]. 누르면 그 값을 끈다
export function FilterChip({ label, onRemove }: FilterChipProps) {
  const { focusAfterRemove, indexOf } = useFilterChipsContext();

  return (
    <Button
      data-slot="filter-chip"
      size="xxs"
      variant="secondary"
      aria-label={`${label} 필터 지우기`}
      onClick={(event) => {
        focusAfterRemove(indexOf(event.currentTarget));
        onRemove();
      }}
      className="shrink-0 cursor-pointer text-[0.8125rem] leading-4.5 rounded-2xl font-medium"
    >
      <span aria-hidden>{label}</span>
      <XIcon
        data-icon="inline-end"
        aria-hidden
        className="size-3.25 text-foreground/70"
      />
    </Button>
  );
}

// 모두 지우기 (칩 줄 오른쪽, 스크롤 밖)
export function FilterChipsClear({ onClear }: { onClear: () => void }) {
  const { focusAfterRemove } = useFilterChipsContext();

  return (
    <Button
      size="xxs"
      variant="ghost"
      aria-label="필터 모두 지우기"
      onClick={() => {
        focusAfterRemove(0);
        onClear();
      }}
      className={cn(
        'shrink-0 cursor-pointer text-[0.8125rem] leading-4.5 font-medium px-2',
        'underline underline-offset-2 hover:bg-transparent dark:hover:bg-transparent',
      )}
    >
      모두 지우기
    </Button>
  );
}
