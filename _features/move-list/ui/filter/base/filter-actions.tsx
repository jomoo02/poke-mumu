'use client';

import { useRef, type ReactElement, type ReactNode } from 'react';

import { Button } from '@/_shared/ui/button';

export interface FilterActionsProps {
  // 아래 닫기 버튼 문구 ('120개 보기')
  resultLabel: string;
  canReset: boolean;
  onReset: () => void;
}

interface Props extends FilterActionsProps {
  // [N개 보기] 버튼을 드로어·다이얼로그의 Close로 감싼다
  renderClose: (button: ReactElement) => ReactNode;
}

// 필터 아래 버튼 [초기화][N개 보기]. 고르는 즉시 반영되므로 '보기'는 닫기만 한다
export function FilterActions({
  resultLabel,
  canReset,
  onReset,
  renderClose,
}: Props) {
  // 초기화하면 그 버튼이 막혀 포커스를 잃으므로 '보기'로 옮긴다
  const doneRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <Button
        variant="secondary"
        disabled={!canReset}
        onClick={() => {
          onReset();
          doneRef.current?.focus();
        }}
        className="h-12 cursor-pointer rounded-lg px-6 text-base"
      >
        초기화
      </Button>
      {renderClose(
        <Button
          ref={doneRef}
          className="h-12 flex-1 cursor-pointer rounded-lg text-base"
        >
          {resultLabel}
        </Button>,
      )}
    </>
  );
}
