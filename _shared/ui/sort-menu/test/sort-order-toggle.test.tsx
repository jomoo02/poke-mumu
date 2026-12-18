import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { SortOrderToggle } from '../sort-order-toggle';

afterEach(cleanup);

const OPTIONS = [
  { order: 'asc', label: '오름차순' },
  { order: 'desc', label: '내림차순' },
] as const;

describe('SortOrderToggle', () => {
  it('두 방향을 라디오로 보이고 지금 방향만 고른 상태다', () => {
    render(
      <SortOrderToggle value="asc" options={OPTIONS} onSelect={vi.fn()} />,
    );

    expect(screen.getByRole('radiogroup', { name: '정렬 방향' })).toBeTruthy();
    expect(
      screen
        .getByRole('radio', { name: '오름차순' })
        .getAttribute('aria-checked'),
    ).toBe('true');
    expect(
      screen
        .getByRole('radio', { name: '내림차순' })
        .getAttribute('aria-checked'),
    ).toBe('false');
  });

  it('다른 방향을 누르면 그 방향을 넘긴다', () => {
    const onSelect = vi.fn();

    render(
      <SortOrderToggle value="asc" options={OPTIONS} onSelect={onSelect} />,
    );
    fireEvent.click(screen.getByRole('radio', { name: '내림차순' }));

    expect(onSelect).toHaveBeenCalledWith('desc');
  });
});
