import { cn } from '@/_shared/lib/cn';

// 실제 부품과 스켈레톤이 함께 쓰는 크기. 'use client' 파일의 상수는 서버(스켈레톤)에서 값으로 읽히지 않아 여기에 둔다

// 검색창: md 미만 44px·남는 폭 (⚙ 옆), md 이상 40px·한 줄 전체 (필터·개수·정렬은 다음 줄)
const SEARCH_SIZE_CLASS_NAME = cn('h-11 min-w-0 flex-1 md:h-10 md:basis-full');

// 개수: md 미만 한 줄 '기술 902개', md 이상 두 줄 오른쪽 정렬 ('기술' / '902개').
// md 이상 두 줄(20px × 2)은 둘째 줄(필터 버튼 36px) 높이를 크게 늘리지 않는다
const COUNT_CLASS_NAME = cn('shrink-0 text-sm md:text-right');

export { COUNT_CLASS_NAME, SEARCH_SIZE_CLASS_NAME };
