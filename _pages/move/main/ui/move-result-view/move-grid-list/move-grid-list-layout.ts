import { cn } from '@/_shared/lib/cn';

// 카드 목록 grid: 1열, sm부터 2열 (MoveGridList · 스켈레톤)
export const MOVE_GRID_LIST_CLASS_NAME = cn(
  'grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6',
);

// 카드 틀: 여백·모서리·테두리 (MoveCard · 스켈레톤)
export const MOVE_CARD_FRAME_CLASS_NAME = cn(
  'flex h-full flex-col gap-1.5 rounded-3xl border bg-card px-5 py-4.5',
);
