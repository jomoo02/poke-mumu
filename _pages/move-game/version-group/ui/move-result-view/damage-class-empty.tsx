import { cn } from '@/_shared/lib/cn';

interface DamageClassEmptyProps {
  // 배경 등. 크기는 DamageClassIcon과 같게 둔다
  className?: string;
}

/**
 * 분류가 없는 기술의 '-' (분류 아이콘과 같은 28px 칸).
 * 일반 Z기술·다이맥스 기술은 원래 기술의 분류를 따라 값이 하나로 정해지지 않는다
 * (전용 Z기술·다이월은 분류가 있다). '-'는 스크린리더가 '대시'로 읽으므로 이유를 글자로 준다
 */
export default function DamageClassEmpty({ className }: DamageClassEmptyProps) {
  return (
    <span
      className={cn(
        'flex size-7 shrink-0 items-center justify-center rounded-sm',
        className,
      )}
    >
      <span aria-hidden>-</span>
      <span className="sr-only">분류는 원래 기술에 따라 다름</span>
    </span>
  );
}
