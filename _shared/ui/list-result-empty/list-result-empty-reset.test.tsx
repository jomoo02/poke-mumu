import { afterEach, describe, expect, it, vi } from 'vitest';
import { createRef, type ReactNode } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { ListResultEmptyReset } from './list-result-empty-reset';

// jsdom은 배치를 계산하지 않아 getClientRects가 늘 비어 있다: 화면에 보이는 트리거로 표시한다
const markVisible = (element: HTMLElement) => {
  element.getClientRects = () => [new DOMRect()] as unknown as DOMRectList;
};

afterEach(cleanup);

const renderReset = (toolbar: ReactNode, onReset = vi.fn()) => {
  const rootRef = createRef<HTMLDivElement>();

  render(
    <>
      <div ref={rootRef} data-testid="root">
        {toolbar}
      </div>
      {/* 범위 밖의 다른 목록 툴바 */}
      <div>
        <button type="button" data-filter-trigger data-testid="outside">
          다른 목록 필터
        </button>
      </div>
      <ListResultEmptyReset onReset={onReset} focusRootRef={rootRef} />
    </>,
  );

  markVisible(screen.getByTestId('outside'));

  return { onReset };
};

describe('ListResultEmptyReset', () => {
  it('누르면 onReset을 한 번 부른다', () => {
    const { onReset } = renderReset(null);

    fireEvent.click(screen.getByRole('button', { name: '초기화' }));

    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it('범위 안의 보이는 필터 트리거로 포커스를 옮긴다 (숨은 쪽·범위 밖은 고르지 않는다)', () => {
    renderReset(
      <>
        <button type="button" data-filter-trigger data-testid="hidden">
          필터 (md 미만)
        </button>
        <button type="button" data-filter-trigger data-testid="visible">
          필터
        </button>
        <input data-list-search-input aria-label="검색" />
      </>,
    );
    markVisible(screen.getByTestId('visible'));

    fireEvent.click(screen.getByRole('button', { name: '초기화' }));

    expect(document.activeElement).toBe(screen.getByTestId('visible'));
  });

  it('범위 안에 필터 트리거가 없으면 검색창으로 옮긴다', () => {
    renderReset(<input data-list-search-input aria-label="검색" />);

    fireEvent.click(screen.getByRole('button', { name: '초기화' }));

    expect(document.activeElement).toBe(screen.getByLabelText('검색'));
  });
});
